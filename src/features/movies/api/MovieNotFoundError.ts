export class MovieNotFoundError extends Error {
  constructor(id: number) {
    super(`Movie ${id} not found`);
    this.name = 'MovieNotFoundError';
  }
}
