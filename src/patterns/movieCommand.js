export class UpdateMovieCommand {
  constructor(movieFacade, movieId, movieData) {
    this.movieFacade = movieFacade;
    this.movieId = movieId;
    this.movieData = movieData;
  }

  execute() {
    return this.movieFacade.updateMovie(
      this.movieId,
      this.movieData
    );
  }
}

export class DeleteMovieCommand {
  constructor(movieFacade, movieId) {
    this.movieFacade = movieFacade;
    this.movieId = movieId;
  }

  execute() {
    return this.movieFacade.deleteMovie(this.movieId);
  }
}