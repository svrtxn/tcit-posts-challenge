import pg from 'pg';
import { env } from './env.js';
const { Pool } = pg;
export const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
});
pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL pool error:', error);
});
export const checkDatabaseConnection = async () => {
    const client = await pool.connect();
    try {
        await client.query('SELECT 1');
    }
    finally {
        client.release();
    }
};
export const closeDatabaseConnection = async () => {
    await pool.end();
};
//# sourceMappingURL=database.js.map