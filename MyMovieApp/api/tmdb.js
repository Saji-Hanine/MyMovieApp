const API_KEY = '96e5ecf2a66993fa9d008f25249ef6ed';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export const getPopularMovies = async (page = 1) => {
  const url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=${page}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Erreur API TMDB');
  const json = await res.json();
  return json.results;
};

export const getImageUrl = (path) => path ? `${IMAGE_BASE}${path}` : null;