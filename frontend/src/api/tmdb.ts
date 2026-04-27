const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL
const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE

export interface TMDBMovie {
  id: number
  title: string
  poster_path: string | null
  overview?: string
  release_date?: string
  vote_average?: number
}

function getHeaders() {
  return {
    accept: 'application/json',
  }
}

export function getPosterUrl(path: string | null) {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image'
  return `${IMAGE_BASE}${path}`
}

export async function searchMovies(query: string): Promise<TMDBMovie[]> {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
    { headers: getHeaders() }
  )

  if (!res.ok) {
    throw new Error('Failed to search movies from TMDB')
  }

  const data = await res.json()
  return data.results || []
}

export async function getMoviePosterByTitle(title: string): Promise<string | null> {
  const results = await searchMovies(title)
  if (!results.length) return null
  return getPosterUrl(results[0].poster_path)
}

export async function getTrendingMovies(): Promise<TMDBMovie[]> {
  const res = await fetch(
    `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&language=en-US`,
    { headers: getHeaders() }
  )

  if (!res.ok) {
    throw new Error('Failed to fetch trending movies')
  }

  const data = await res.json()
  return data.results || []
}