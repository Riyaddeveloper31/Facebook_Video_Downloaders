import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

import apiRouter from './server/routes/video.js';
import { errorHandler } from './server/middleware/error.js';

// Load environment variables
dotenv.config();

const PORT = 3000;
const HOST = '0.0.0.0';
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();

  // Enable trust proxy so express-rate-limit and Express can correctly determine client IP addresses behind Cloud Run/reverse proxy
  app.set('trust proxy', 1);

  // 1. Logging Middleware
  app.use(morgan(isProd ? 'combined' : 'dev'));

  // 2. Gzip compression
  app.use(compression());

  // 3. Security Header Middleware with iframe preview friendliness
  app.use(
    helmet({
      contentSecurityPolicy: false, // Bypassed to allow Vite hot reloads & CDN assets inside AI Studio frame
      crossOriginEmbedderPolicy: false, // Prevents media loading blocks
      crossOriginResourcePolicy: { policy: 'cross-origin' }
    })
  );

  // 4. CORS config
  app.use(cors());

  // 5. Body Parsing Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // 6. Rate Limiting for API routes
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 120, // Limit each IP to 120 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    validate: false, // Disables all built-in validation checks (such as Forwarded header and proxy checks)
    message: {
      status: 'error',
      error: {
        code: 'TOO_MANY_REQUESTS',
        message: 'Too many requests from this client. Please slow down and try again later.'
      }
    }
  });
  app.use('/api/', apiLimiter);

  // 7. Mount Core API Router
  app.use('/api', apiRouter);

  // 8. Integrate Client-Side Assets & Vite Middleware
  if (!isProd) {
    console.log('[Dev Server] Mounting Vite Developer Middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('[Prod Server] Serving built static assets...');
    const distPath = path.join(process.cwd(), 'dist');
    
    // Serve static frontend files
    app.use(express.static(distPath, { maxAge: '1d' }));
    
    // Fallback all non-API paths to client-side router index.html
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // 9. Centralized Error Middleware (must be after all routes)
  app.use(errorHandler);

  // 10. Boot server
  app.listen(PORT, HOST, () => {
    console.log(`=========================================`);
    console.log(`🚀 Downloader backend is online and live!`);
    console.log(`🌐 Address: http://${HOST}:${PORT}`);
    console.log(`🛠️ Mode: ${isProd ? 'Production' : 'Development'}`);
    console.log(`=========================================`);
  });
}

startServer().catch(err => {
  console.error('CRITICAL: Server boot failed:', err);
  process.exit(1);
});
