
export function createMovie(data, userId, timestamp) {
  return {
    title: data.title.trim(),
    director: data.director.trim(),
    year: Number(data.year),
    rating: Number(data.rating),
    date: data.date,
    review: data.review.trim(),
    userId,
    createdAt: timestamp,
  };
}