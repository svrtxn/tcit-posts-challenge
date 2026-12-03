import { createApp } from './app.js';
import { checkDatabaseConnection, closeDatabaseConnection, } from './config/database.js';
import { env } from './config/env.js';
const app = createApp();
const startServer = async () => {
    try {
        await checkDatabaseConnection();
        console.info('PostgreSQL connection established successfully.');
        const server = app.listen(env.PORT, () => {
            console.info(`TCIT Posts API running on port ${env.PORT}`);
        });
        let isShuttingDown = false;
        const shutdown = (signal) => {
            if (isShuttingDown) {
                return;
            }
            isShuttingDown = true;
            console.info(`${signal} received. Closing server...`);
            server.close((error) => {
                void (async () => {
                    try {
                        if (error) {
                            console.error('Error closing HTTP server:', error);
                            process.exitCode = 1;
                        }
                        await closeDatabaseConnection();
                        console.info('PostgreSQL connection pool closed.');
                    }
                    catch (shutdownError) {
                        console.error('Error during shutdown:', shutdownError);
                        process.exitCode = 1;
                    }
                })();
            });
        };
        process.once('SIGINT', () => shutdown('SIGINT'));
        process.once('SIGTERM', () => shutdown('SIGTERM'));
    }
    catch (error) {
        console.error('Failed to start TCIT Posts API:', error);
        await closeDatabaseConnection();
        process.exitCode = 1;
    }
};
void startServer();
//# sourceMappingURL=server.js.map