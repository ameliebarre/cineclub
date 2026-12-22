import { ApiError } from '../../../shared/api/http/ApiError';
import { httpClient } from '../../../shared/api/http/httpClient';

import { movieSchema, type Movie } from '../../../shared/schemas/movie.schema';
import { MovieNotFoundError } from './MovieNotFoundError';

export const moviesApi = {
  async getById(id: number, signal?: AbortSignal): Promise<Movie> {
    try {
      const response = await httpClient.get(`/movie/${id}`, { signal });
      return movieSchema.parse(response.data);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        throw new MovieNotFoundError(id);
      }

      throw error;
    }
  },

  // Comparaison : même fonction avec le client basé sur fetch à la place d'axios.
  // L'usage est identique car fetchHttpClient expose la même interface `.get -> { data }`.
  //
  // import { fetchHttpClient } from '../../../shared/api/http/fetchHttpClient';
  //
  // async getById(id: number, signal?: AbortSignal): Promise<Movie> {
  //   try {
  //     const response = await fetchHttpClient.get(`/movie/${id}`, { signal });
  //     return movieSchema.parse(response.data);
  //   } catch (error) {
  //     if (error instanceof ApiError && error.status === 404) {
  //       throw new MovieNotFoundError(id);
  //     }
  //
  //     throw error;
  //   }
  // },
};
