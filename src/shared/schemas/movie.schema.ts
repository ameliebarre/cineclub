import { z } from 'zod';

export const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export type Genre = z.infer<typeof genreSchema>;

export const movieSchema = z.object({
  id: z.number(),
  title: z.string(),
  overview: z.string(),
  backdrop_path: z.string().nullable(),
  poster_path: z.string().nullable(),
  genres: z.array(genreSchema),
  release_date: z.string(),
  vote_average: z.number(),
});

export type Movie = z.infer<typeof movieSchema>;
