export const movieSortStrategies = {
  latest: (a, b) => {
    return (
      (b.createdAt?.seconds || 0) -
      (a.createdAt?.seconds || 0)
    );
  },

  rating: (a, b) => {
    return b.rating - a.rating;
  },
};

export function sortMovies(movies, strategy) {
  const sortFunction =
    movieSortStrategies[strategy] ||
    movieSortStrategies.latest;

  return [...movies].sort(sortFunction);
}
