import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { corsOptions } from './config/cors.js';
import { errorHandler } from './middleware/error.middleware.js';
import { notFoundHandler } from './middleware/not-found.middleware.js';
import { createApiV1Router } from './routes/index.routes.js';

export const createApp = (routerOverrides = undefined) => {
  const app = express();
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(express.json({ limit: '100kb' }));

  app.use('/api/v1', createApiV1Router(routerOverrides));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
