import { URL } from 'url';

/**
 * Validates whether a string is a valid Facebook Video or Reel URL.
 */
export function isValidFacebookUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    const host = parsed.hostname.toLowerCase();
    
    // Accept standard facebook domains
    const allowedHosts = [
      'facebook.com',
      'www.facebook.com',
      'm.facebook.com',
      'web.facebook.com',
      'fb.watch',
      'www.fb.watch',
      'fb.gg',
      'www.fb.gg'
    ];
    
    return allowedHosts.some(allowed => host === allowed || host.endsWith('.' + allowed));
  } catch (e) {
    return false;
  }
}

/**
 * Normalizes Facebook URLs and extracts potential video/reel IDs.
 */
export function extractFacebookId(urlString: string): { id: string | null; type: 'video' | 'reel' | 'unknown' } {
  try {
    const parsed = new URL(urlString);
    const pathname = parsed.pathname;
    
    // Case 1: Watch query parameter /watch/?v=12345
    if (pathname.includes('/watch')) {
      const v = parsed.searchParams.get('v');
      if (v) return { id: v, type: 'video' };
    }
    
    // Case 2: Reel path /reel/123456
    const reelMatch = pathname.match(/\/reel\/(\d+)/);
    if (reelMatch) return { id: reelMatch[1], type: 'reel' };
    
    // Case 3: Share path /share/r/12345 or /share/v/12345
    const shareReelMatch = pathname.match(/\/share\/r\/(\d+)/);
    if (shareReelMatch) return { id: shareReelMatch[1], type: 'reel' };
    const shareVideoMatch = pathname.match(/\/share\/v\/(\d+)/);
    if (shareVideoMatch) return { id: shareVideoMatch[1], type: 'video' };

    // Case 4: Standard videos path /videos/123456
    const videoMatch = pathname.match(/\/videos\/(\d+)/);
    if (videoMatch) return { id: videoMatch[1], type: 'video' };
    
    // Case 5: Path contains multiple segments, check last numeric segment as fallback
    const pathParts = pathname.split('/').filter(Boolean);
    for (const part of pathParts) {
      if (/^\d{8,25}$/.test(part)) {
        return { id: part, type: 'video' };
      }
    }
    
    return { id: null, type: 'unknown' };
  } catch (e) {
    return { id: null, type: 'unknown' };
  }
}
