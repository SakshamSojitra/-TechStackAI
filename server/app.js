import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import passport, { configurePassport } from './config/passport.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

function debugRequestLogger(request, _response, next) {
  console.log('[request]', {
    method: request.method,
    url: request.originalUrl,
    body: request.body,
  });
  next();
}

function registerRoutes(app, registeredRoutes) {
  app.get('/', (_request, response) => {
    response.json({
      success: true,
      message: 'TechStack AI Backend Running',
    });
  });
  registeredRoutes.push('GET /');

  app.get('/api', (_request, response) => {
    response.json({
      success: true,
      message: 'API Working',
    });
  });
  registeredRoutes.push('GET /api');

  app.get('/api/health', (_request, response) => {
    response.json({ success: true, message: 'API Working' });
  });
  registeredRoutes.push('GET /api/health');

  app.get('/favicon.ico', (_request, response) => {
    response.status(204).end();
  });
  registeredRoutes.push('GET /favicon.ico');

  app.use('/api/auth', authRoutes);
  registeredRoutes.push('USE /api/auth');
  app.use('/api/chat', chatRoutes);
  registeredRoutes.push('USE /api/chat');
  app.use('/api/chats', chatRoutes);
  registeredRoutes.push('USE /api/chats');
  app.use('/api/ai', aiRoutes);
  registeredRoutes.push('USE /api/ai');
  app.use('/api/subscription', subscriptionRoutes);
  registeredRoutes.push('USE /api/subscription');
  app.use('/api/subscriptions', subscriptionRoutes);
  registeredRoutes.push('USE /api/subscriptions');
  app.use('/api/settings', settingsRoutes);
  registeredRoutes.push('USE /api/settings');
  app.use('/api/user', userRoutes);
  registeredRoutes.push('USE /api/user');
  app.use('/api/users', userRoutes);
  registeredRoutes.push('USE /api/users');
  app.use('/api/admin', adminRoutes);
  registeredRoutes.push('USE /api/admin');
  app.use('/api/payments', paymentRoutes);
  registeredRoutes.push('USE /api/payments');

  app.use(notFound);
  registeredRoutes.push('USE * notFound');
  app.use(errorHandler);
  registeredRoutes.push('USE * errorHandler');
}

export function createApp() {
  const app = express();
  const registeredRoutes = [];

  app.use(
    cors({
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    })
  );
  app.use(helmet());
  app.use(compression());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
  app.use(passport.initialize());
  configurePassport();
  app.use(debugRequestLogger);

  registerRoutes(app, registeredRoutes);

  console.log('Registered routes:');
  registeredRoutes.forEach((route) => console.log(`  ${route}`));

  return app;
}

export function getRouteDebugger() {
  return debugRequestLogger;
}
