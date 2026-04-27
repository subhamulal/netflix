import { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import TrendingSection from './components/TrendingSection'
import { getMoviePosterByTitle, getTrendingMovies } from './api/tmdb'
import './app.css'

export interface Movie {
  title: string
  poster: string | null
}

export interface TrendingMovie {
  id: number
  title: string
  poster_path: string | null
  overview?: string
}

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [trending, setTrending] = useState<TrendingMovie[]>([])
  const [loading, setLoading] = useState(false)
  const [trendingLoading, setTrendingLoading] = useState(false)
  const [error, setError] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    const loadTrending = async () => {
      try {
        setTrendingLoading(true)
        const data = await getTrendingMovies()
        setTrending(data.slice(0, 8))
      } catch (err) {
        console.error(err)
      } finally {
        setTrendingLoading(false)
      }
    }

    loadTrending()
  }, [])

  const handleRecommend = async () => {
    if (!query.trim()) {
      setError('Please enter a movie name.')
      setMovies([])
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `http://127.0.0.1:8000/recommend/${encodeURIComponent(query)}`
      )

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to fetch recommendations.')
      }

      const data = await response.json()

      const moviesWithPosters = await Promise.all(
        (data.recommendations || []).map(async (title: string) => {
          const poster = await getMoviePosterByTitle(title)
          return { title, poster }
        })
      )

      setMovies(moviesWithPosters)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Could not get recommendations from backend.')
      }
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const handleAutocomplete = async (value: string) => {
    setQuery(value)

    if (!value.trim()) {
      setSuggestions([])
      return
    }

    try {
      const { searchMovies } = await import('./api/tmdb')
      const results = await searchMovies(value)
      const titles = results.slice(0, 5).map((movie) => movie.title)
      setSuggestions(titles)
    } catch (err) {
      console.error(err)
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (title: string) => {
    setQuery(title)
    setSuggestions([])
  }

  return (
    <div className="app">
      <div className="overlay">
        <header className="hero">
          <h1>Netflix Movie Recommendation System</h1>
          <p>Discover movies similar to your favorites</p>
        </header>

        <SearchBar
          query={query}
          setQuery={handleAutocomplete}
          onSearch={handleRecommend}
          suggestions={suggestions}
          onSuggestionClick={handleSuggestionClick}
        />

        {loading && (
          <div className="spinner-wrap">
            <div className="spinner"></div>
            <p className="status">Loading recommendations...</p>
          </div>
        )}

        {error && <p className="status error">{error}</p>}

        {!loading && !error && movies.length > 0 && (
          <MovieList movies={movies} />
        )}

        <TrendingSection movies={trending} loading={trendingLoading} />
      </div>
    </div>
  )
}

export default App