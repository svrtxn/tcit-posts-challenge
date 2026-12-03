
import cors from 'cors';
import express, { type Express } from 'express';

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

  return app;
};
