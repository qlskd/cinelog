export function adaptMovie(doc) {
  const data = doc.data();

  return {
    id: doc.id,
    title: data.title || "",
    director: data.director || "",
    year: Number(data.year) || 0,
    rating: Number(data.rating) || 0,
    date: data.date || "",
    review: data.review || "",
    userId: data.userId || "",
    createdAt: data.createdAt || null,
  };
}