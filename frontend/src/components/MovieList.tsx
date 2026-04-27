import MovieCard from './MovieCard'

interface Movie {
  title: string
  poster: string | null
}

interface MovieListProps {
  movies: Movie[]
}

function MovieList({ movies }: MovieListProps) {
  return (
    <div className="movie-section">
      <h2>Recommended Movies</h2>
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            title={movie.title}
            poster={movie.poster}
          />
        ))}
      </div>
    </div>
  )
}

export default MovieList