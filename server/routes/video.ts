import { Router } from 'express';
import {
  handleHealthCheck,
  handleVideoInfo,
  handleVideoProcess,
  handleDownloadProxy,
  handleLimitStatus,
  handleRegisterDownload
} from '../controllers/video.js';

const router = Router();

// Health Check
router.get('/health', handleHealthCheck);

// Retrieve Video Metadata & Option List
router.post('/video/info', handleVideoInfo);

// Process Specific Quality Selection
router.post('/video/process', handleVideoProcess);

// Stream Proxy
router.get('/video/download-proxy', handleDownloadProxy);

// Download Limits Check & Registration
router.get('/video/limit-status', handleLimitStatus);
router.post('/video/register-download', handleRegisterDownload);

export default router;
