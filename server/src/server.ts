
import 'dotenv/config';

import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 3000);

const app = createApp();

const server = app.listen(PORT, () => {
  console.info(`TCIT Posts API running on port ${PORT}`);
});

const shutdown = (signal: string): void => {
  console.info(`${signal} received. Closing HTTP server...`);

  server.close((error) => {
    if (error) {
      console.error('Error while closing HTTP server:', error);
      process.exitCode = 1;
      return;
    }

    console.info('HTTP server closed successfully.');
  });
};

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
