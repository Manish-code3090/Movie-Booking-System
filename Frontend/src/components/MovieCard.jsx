
import { Link } from 'react-router-dom'
import '../index.css'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie._id}`} className="movie-card">
      <div className="poster">
        <img
          src={movie.posterUrl}
          alt={movie.title}
        />

        <div className="poster-overlay">
          <span className="movie-rating">
            ★ {movie?.rating?.toFixed(1) || 'N/A'}
          </span>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-description">
  {movie?.description || 'No description available.'}
</p>

        <p className="movie-meta">
          {movie?.genre?.join(' · ')}
        </p>

        <span className="movie-language">
          {movie?.language}
        </span>
      </div>
    </Link>
  )
}
