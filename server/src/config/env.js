import 'dotenv/config';
import { z } from 'zod';
const envSchema = z.object({
    NODE_ENV: z
        .enum(['development', 'production', 'test'])
        .default('development'),
    PORT: z.coerce
        .number()
        .int()
        .positive()
        .max(65535)
        .default(3000),
    DATABASE_URL: z.string().min(1, 'DATABASE_URL es obligatoria'),
});
const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
    console.error('Invalid environment configuration:', z.treeifyError(parsedEnv.error));
    throw new Error('Environment configuration is invalid');
}
export const env = parsedEnv.data;
//# sourceMappingURL=env.js.map