import axios from 'axios';
import { env } from '../../config/env';
import { ApiError } from './ApiError';

export const httpClient = axios.create({
  baseURL: env.TMDB_API_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message =
        (error.response?.data as { status_message?: string } | undefined)
          ?.status_message ?? error.message;
      return Promise.reject(new ApiError(message, status));
    }

    return Promise.reject(error);
  },
);
