import { useMovie } from '../../movies/hooks/useMovie';
import { HeroBanner } from '../components/HeroBanner';
import { FEATURED_MOVIE_ID } from '../constants';

export function Homepage() {
  const { data: movie, isLoading, isError } = useMovie(FEATURED_MOVIE_ID);

  if (isLoading) {
    return <p>Loading…</p>;
  }

  if (isError || !movie) {
    return <p>Something went wrong while loading the featured movie.</p>;
  }

  return <HeroBanner movie={movie} />;
}
