import { useQuery } from '@tanstack/react-query';
import { movieKeys } from '../api/movies.keys';
import { moviesApi } from '../api/movies.api';

export function useMovie(id: number) {
  return useQuery({
    queryKey: movieKeys.detail(id),
    queryFn: ({ signal }) => moviesApi.getById(id, signal),
    enabled: Boolean(id),
  });
}
