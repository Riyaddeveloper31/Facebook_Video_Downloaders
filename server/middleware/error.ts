import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  status?: number;
  code?: string;
}

export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('[Centralized Error Handler]:', err.stack || err.message);

  let status = err.status || 500;
  let code = err.code || 'INTERNAL_SERVER_ERROR';
  let message = err.message || 'An unexpected error occurred on the server.';

  // Map known exception types to standard HTTP statuses and clear customer copy
  if (err.message === 'LOGIN_REQUIRED') {
    status = 403;
    code = 'LOGIN_REQUIRED';
    message = 'This Facebook post requires login or is restricted to members only. We do not bypass user privacy settings.';
  } else if (err.message === 'DELETED_OR_PRIVATE') {
    status = 404;
    code = 'NOT_FOUND_OR_PRIVATE';
    message = 'This video or reel is private, deleted, or requires specific audience authorization.';
  } else if (err.message === 'UNSUPPORTED_URL') {
    status = 400;
    code = 'UNSUPPORTED_URL';
    message = 'The URL entered is not a recognized Facebook Video or Reel. Please verify and try again.';
  } else if (err.message === 'NO_DOWNLOAD_STREAM_FOUND') {
    status = 422;
    code = 'STREAM_NOT_FOUND';
    message = 'The server fetched the page successfully but could not extract a direct video file. The post might be restricted, expired, or DRM-protected.';
  } else if (err.message === 'NETWORK_ERROR') {
    status = 502;
    code = 'FIREWALL_BLOCK';
    message = 'Facebook block detected. The server was rate-limited or blocked by Facebook\'s crawler protections. Turn on Sandbox Mode to test full downloader functionality.';
  }

  res.status(status).json({
    status: 'error',
    error: {
      code,
      message,
      timestamp: new Date().toISOString()
    }
  });
}
