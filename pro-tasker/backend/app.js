import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';

import csrfProtection from './middleware/csrfProtection.js';
import errorHandler from './middleware/errorHandler.js';

import {
  createApiLimiter,
  createAuthLimiter,
} from './middleware/rateLimiter.js';

// Create and configure the Express application
export const createApp = () => {
  const app = express();

  const clientOrigin = process.env.CLIENT_URL || 'http://localhost:5173';

  // Trust the hosting platform's reverse proxy
  if (process.env.TRUST_PROXY === '1') {
    app.set('trust proxy', 1);
  }

  // Security headers
  app.use(helmet());

  // Allow requests from the trusted frontend
  app.use(
    cors({
      origin: clientOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'X-CSRF-Protection'],
    })
  );

  // Health check
  app.get('/api/health', (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    return res.status(isConnected ? 200 : 503).json({
      success: isConnected,
      message: 'Pro-Tasker API is running',
      database: isConnected ? 'Connected' : 'Disconnected',
    });
  });

  // Protect API endpoints
  app.use('/api', createApiLimiter());
  app.use('/api', csrfProtection(clientOrigin));

  // Parse request bodies and cookies
  app.use(express.json({ limit: '10kb' }));
  app.use(cookieParser());

  // Limit authentication attempts
  const authLimiter = createAuthLimiter();

  app.use('/api/auth/login', authLimiter);
  app.use('/api/auth/register', authLimiter);

  // Prevent caching of authentication responses
  app.use('/api/auth', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  // Application routes
  app.use('/api/auth', authRoutes);
  app.use('/api/projects', projectRoutes);

  // Unknown routes
  app.use((req, res) => {
    return res.status(404).json({
      success: false,
      message: 'Route not found',
    });
  });

  // Centralized error handling
  app.use(errorHandler);

  return app;
};
