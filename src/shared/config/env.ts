import { z } from 'zod';

const envSchema = z.object({
  TMDB_API_URL: z.string().min(1),
});

export const env = envSchema.parse({
  TMDB_API_URL: import.meta.env.VITE_TMDB_API_URL,
});
