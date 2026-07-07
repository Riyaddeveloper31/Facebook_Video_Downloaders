import { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { isValidFacebookUrl } from '../utils/validator.js';
import { fetchVideoMetadata } from '../services/facebook.js';

/**
 * Health Check handler
 */
export function handleHealthCheck(req: Request, res: Response) {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Facebook Video & Reels Downloader API',
    version: '1.0.0'
  });
}

/**
 * Fetch video details and download metadata
 */
export async function handleVideoInfo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { url, sandbox } = req.body;

    if (!url) {
      res.status(400).json({ error: 'URL_REQUIRED', message: 'A URL is required to retrieve video information.' });
      return;
    }

    if (!isValidFacebookUrl(url)) {
      res.status(400).json({ error: 'INVALID_URL', message: 'Please provide a valid Facebook Video or Reel URL.' });
      return;
    }

    const useSandbox = sandbox === true || sandbox === 'true';
    const metadata = await fetchVideoMetadata(url, useSandbox);

    // Append proxy download URLs to each download option for frontend security and bypass CORS
    const enrichedDownloads = metadata.downloads.map(dl => {
      const proxyUrl = `/api/video/download-proxy?url=${encodeURIComponent(dl.url)}&filename=${encodeURIComponent(metadata.title.replace(/[^a-z0-9]/gi, '_').toLowerCase())}.${dl.ext}`;
      return {
        ...dl,
        proxyUrl
      };
    });

    res.json({
      status: 'success',
      data: {
        ...metadata,
        downloads: enrichedDownloads
      }
    });
  } catch (error: any) {
    next(error);
  }
}

/**
 * Securely proxies video streaming chunks to the browser.
 * This completely isolates the client from contacting Facebook servers directly,
 * avoids CORS issues, and provides secure down-streaming.
 */
export async function handleDownloadProxy(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const targetUrl = req.query.url as string;
    const filename = (req.query.filename as string) || 'facebook_video.mp4';

    if (!targetUrl) {
      res.status(400).send('Target URL is required for the download proxy.');
      return;
    }

    // Handle sandbox sample files or external media URLs
    const isSandboxUrl = targetUrl.includes('assets.mixkit.co') || targetUrl.includes('sandbox');

    // Make request to target media URL
    const mediaResponse = await axios({
      method: 'get',
      url: targetUrl,
      responseType: 'stream',
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.facebook.com/',
      }
    });

    // Extract headers
    const contentType = mediaResponse.headers['content-type'] || 'video/mp4';
    const contentLength = mediaResponse.headers['content-length'];

    res.setHeader('Content-Type', String(contentType));
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(filename)}"`);
    
    if (contentLength) {
      res.setHeader('Content-Length', String(contentLength));
    }

    // Pipe stream directly to browser response
    mediaResponse.data.pipe(res);

    mediaResponse.data.on('error', (err: any) => {
      console.error('Error occurred during stream pipe:', err);
      if (!res.headersSent) {
        res.status(500).send('Streaming interruption.');
      }
    });

  } catch (error: any) {
    console.error('Proxy download failed:', error.message);
    if (!res.headersSent) {
      res.status(500).send('The file download request failed. This video stream may be private, expired, or restricted.');
    }
  }
}

/**
 * Process a batch of videos or trigger server-side optimization
 */
export async function handleVideoProcess(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { url, quality, sandbox } = req.body;

    if (!url) {
      res.status(400).json({ error: 'URL_REQUIRED', message: 'A URL is required.' });
      return;
    }

    if (!isValidFacebookUrl(url)) {
      res.status(400).json({ error: 'INVALID_URL', message: 'Please enter a valid Facebook URL.' });
      return;
    }

    // Reuse info retrieval as process logic to fetch optimal download proxy
    const useSandbox = sandbox === true || sandbox === 'true';
    const metadata = await fetchVideoMetadata(url, useSandbox);
    const selectedOption = metadata.downloads.find(dl => dl.quality === quality) || metadata.downloads[0];

    if (!selectedOption) {
      res.status(404).json({ error: 'QUALITY_NOT_AVAILABLE', message: `The requested quality '${quality}' is not available.` });
      return;
    }

    const proxyUrl = `/api/video/download-proxy?url=${encodeURIComponent(selectedOption.url)}&filename=${encodeURIComponent(metadata.title.replace(/[^a-z0-9]/gi, '_').toLowerCase())}.${selectedOption.ext}`;

    res.json({
      status: 'success',
      data: {
        id: metadata.id,
        title: metadata.title,
        creator: metadata.creator,
        thumbnail: metadata.thumbnail,
        duration: metadata.duration,
        quality: selectedOption.quality,
        size: selectedOption.size,
        ext: selectedOption.ext,
        downloadUrl: proxyUrl
      }
    });
  } catch (error: any) {
    next(error);
  }
}

// In-Memory IP download database for rolling 24-hour rate limit
const ipDownloads: { [ip: string]: number[] } = {};

function cleanAndGetIpCount(ip: string): number {
  const now = Date.now();
  const oneDayAgo = now - 24 * 60 * 60 * 1000;
  if (!ipDownloads[ip]) {
    ipDownloads[ip] = [];
  }
  // Keep only downloads in the last 24 hours
  ipDownloads[ip] = ipDownloads[ip].filter(t => t > oneDayAgo);
  return ipDownloads[ip].length;
}

/**
 * Check download limit status of current client IP
 */
export function handleLimitStatus(req: Request, res: Response): void {
  const ipRaw = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const clientIp = ipRaw.split(',')[0].trim();
  const count = cleanAndGetIpCount(clientIp);
  res.json({
    status: 'success',
    count,
    limit: 10,
    exceeded: count >= 10
  });
}

/**
 * Safely registers a successful download action for client IP
 */
export function handleRegisterDownload(req: Request, res: Response): void {
  const ipRaw = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const clientIp = ipRaw.split(',')[0].trim();
  const count = cleanAndGetIpCount(clientIp);

  if (count >= 10) {
    res.status(429).json({
      status: 'error',
      error: 'LIMIT_EXCEEDED',
      message: "You have reached today's download limit. Please try again after 24 hours."
    });
    return;
  }

  ipDownloads[clientIp].push(Date.now());
  res.json({
    status: 'success',
    count: ipDownloads[clientIp].length,
    limit: 10
  });
}

