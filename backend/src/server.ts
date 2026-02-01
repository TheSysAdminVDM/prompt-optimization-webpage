import express, { Express, Request, Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config/index.js';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import optimizeRouter from './routes/optimize.js';
import { HealthResponse } from './types/index.js';

/**
 * Initialize Express application
 */
const app: Express = express();

/**
 * Security middleware
 */
app.use(helmet());

/**
 * CORS middleware
 */
app.use(corsMiddleware);

/**
 * Body parsing middleware
 */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/**
 * Logging middleware
 */
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

/**
 * Health check endpoint
 */
app.get('/api/health', (_req: Request, res: Response) => {
  const response: HealthResponse = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Prompt Optimization API',
    version: '1.0.0',
  };
  res.json(response);
});

/**
 * API Routes
 */
app.use('/api/optimize', optimizeRouter);

/**
 * Root endpoint
 */
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Prompt Optimization API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      optimize: 'POST /api/optimize',
    },
  });
});

/**
 * 404 handler
 */
app.use(notFoundHandler);

/**
 * Global error handler (must be last)
 */
app.use(errorHandler);

/**
 * Start server
 */
const startServer = () => {
  try {
    app.listen(config.port, () => {
      console.log('='.repeat(50));
      console.log(`Prompt Optimization Backend`);
      console.log('='.repeat(50));
      console.log(`Environment: ${config.nodeEnv}`);
      console.log(`Server running on port: ${config.port}`);
      console.log(`Health check: http://localhost:${config.port}/api/health`);
      console.log(`API endpoint: http://localhost:${config.port}/api/optimize`);
      console.log('='.repeat(50));
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

/**
 * Graceful shutdown
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

// Start the server
startServer();

export default app;
