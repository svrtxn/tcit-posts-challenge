
import cors from 'cors';
import express, { type Express } from 'express';

import { errorMiddleware } from './middlewares/error.middleware.js';
import { postsRouter } from './modules/posts/posts.routes.js';

export const createApp = (): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      message: 'TCIT Posts API is running',
    });
  });

  app.use('/api/posts', postsRouter);
  app.use(errorMiddleware);

  return app;
};
