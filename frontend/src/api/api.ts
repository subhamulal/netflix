export const getRecommendations = async (movie: string) => {
  const res = await fetch(`http://127.0.0.1:8000/recommend/${movie}`);
  return res.json();
};