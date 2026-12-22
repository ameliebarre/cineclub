import { env } from '../../config/env';
import { ApiError } from './ApiError';

const TIMEOUT_MS = 10000;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface FetchRequestOptions {
  signal?: AbortSignal;
}

interface FetchResponse<T = unknown> {
  data: T;
}

async function request<T = unknown>(
  method: HttpMethod,
  path: string,
  body: unknown,
  { signal }: FetchRequestOptions = {},
): Promise<FetchResponse<T>> {
  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => timeoutController.abort(), TIMEOUT_MS);
  const combinedSignal = signal
    ? AbortSignal.any([signal, timeoutController.signal])
    : timeoutController.signal;

  try {
    const hasBody = body !== undefined;

    const response = await fetch(`${env.TMDB_API_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
      },
      body: hasBody ? JSON.stringify(body) : undefined,
      signal: combinedSignal,
    });

    const responseBody = await response.json().catch(() => undefined);

    if (!response.ok) {
      const message =
        (responseBody as { status_message?: string } | undefined)
          ?.status_message ?? response.statusText;
      throw new ApiError(message, response.status);
    }

    return { data: responseBody as T };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    const message = error instanceof Error ? error.message : 'Request failed';
    throw new ApiError(message);
  } finally {
    clearTimeout(timeoutId);
  }
}

export const fetchHttpClient = {
  get<T = unknown>(path: string, options?: FetchRequestOptions) {
    return request<T>('GET', path, undefined, options);
  },

  post<T = unknown>(path: string, body?: unknown, options?: FetchRequestOptions) {
    return request<T>('POST', path, body, options);
  },

  put<T = unknown>(path: string, body?: unknown, options?: FetchRequestOptions) {
    return request<T>('PUT', path, body, options);
  },

  patch<T = unknown>(path: string, body?: unknown, options?: FetchRequestOptions) {
    return request<T>('PATCH', path, body, options);
  },

  delete<T = unknown>(path: string, options?: FetchRequestOptions) {
    return request<T>('DELETE', path, undefined, options);
  },
};
