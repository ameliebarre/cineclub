import type { Movie } from '../../../shared/schemas';
import { getBackdropUrl } from '../../../shared/lib/tmdbImage';
import './HeroBanner.css';

interface HeroBannerProps {
  movie: Movie;
}

export function HeroBanner({ movie }: HeroBannerProps) {
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null;

  return (
    <section
      className="hero-banner"
      style={
        movie.backdrop_path
          ? { backgroundImage: `url(${getBackdropUrl(movie.backdrop_path)})` }
          : undefined
      }
    >
      <div className="hero-banner__overlay">
        <div className="hero-banner__content">
          <h1 className="hero-banner__title">{movie.title}</h1>

          {movie.genres.length > 0 && (
            <ul className="hero-banner__genres">
              {movie.genres.map((genre) => (
                <li key={genre.id} className="hero-banner__genre">
                  {genre.name}
                </li>
              ))}
            </ul>
          )}

          <p className="hero-banner__overview">{movie.overview}</p>

          <div className="hero-banner__meta">
            {releaseYear && <span>{releaseYear}</span>}
            <span className="hero-banner__rating">
              ★ {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
