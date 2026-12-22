const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export type BackdropSize = 'w300' | 'w780' | 'w1280' | 'original';

export function getBackdropUrl(path: string, size: BackdropSize = 'original'): string {
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}
