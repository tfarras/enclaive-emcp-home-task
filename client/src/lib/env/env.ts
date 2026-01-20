import { z } from 'zod';

const envSchema = z.object({
  VITE_API_URL: z.url(),
});

const parsedEnv = envSchema.safeParse(import.meta.env);

if (!parsedEnv.success) {
  console.error(
    'ENV variables validation failed',
    z.treeifyError(parsedEnv.error),
  );

  throw new Error(
    'Environment variable validation failed. Please check the console for more details.',
  );
}

export const env = {
  apiUrl: parsedEnv.data.VITE_API_URL,
};
