interface Props {
  title: string
  poster: string | null
}

function MovieCard({ title, poster }: Props) {
  return (
    <div className="movie-card">
      <img
        src={poster || 'https://via.placeholder.com/500x750?text=No+Image'}
        alt={title}
        className="movie-image"
      />
      <div className="movie-info">
        <h3>{title}</h3>
      </div>
    </div>
  )
}

export default MovieCard