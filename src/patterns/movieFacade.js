import { movieRepository } from "./movieRepository";
import { createMovie } from "./movieFactory";

export const movieFacade = {
  getMovies(userId) {
    return movieRepository.getAll(userId);
  },

  addMovie(data, userId, timestamp) {
    const newMovie = createMovie(data, userId, timestamp);
    return movieRepository.create(newMovie);
  },

  updateMovie(id, data) {
    return movieRepository.update(id, data);
  },

  deleteMovie(id) {
    return movieRepository.delete(id);
  },
};