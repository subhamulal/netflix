import { getPosterUrl } from '../api/tmdb'

interface TrendingMovie {
  id: number
  title: string
  poster_path: string | null
  overview?: string
}

interface Props {
  movies: TrendingMovie[]
  loading: boolean
}

function TrendingSection({ movies, loading }: Props) {
  return (
    <section className="movie-section">
      <h2>Trending Now</h2>

      {loading ? (
        <p className="status">Loading trending movies...</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                className="movie-image"
              />
              <div className="movie-info">
                <h3>{movie.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default TrendingSection