import { Link } from 'react-router-dom'
import { Button } from './Button.jsx'

export function SongCard({
  song,
  variant = 'grid',
  isActive = false,
  isPlaying = false,
  onSelect,
  onToggleFavorite,
  onRemove,
}) {
  const isCurrentlyPlaying = isActive && isPlaying

  if (variant === 'grid') {
    return (
      <article className={`grid-card ${isActive ? 'grid-card--active' : ''}`.trim()}>
        <Link to={`/song/${song.id}`} className="grid-card__cover-link">
          <img
            src={song.cover}
            alt={`Portada de ${song.title}`}
            className="grid-card__cover"
          />
        </Link>

        <div className="grid-card__body">
          <Link to={`/song/${song.id}`} className="grid-card__title">
            {song.title}
          </Link>
          <p className="grid-card__artist">{song.artist}</p>
        </div>

        <div className="grid-card__footer">
          <span className="grid-card__genre">{song.genre}</span>
          <div className="grid-card__right">
            <span className="grid-card__duration">{song.duration}</span>
            <button
              type="button"
              className={`mini-play-btn ${isCurrentlyPlaying ? 'mini-play-btn--active' : ''}`.trim()}
              onClick={() => onSelect(song.id)}
              aria-label={
                isCurrentlyPlaying
                  ? `Pausar ${song.title}`
                  : `Reproducir ${song.title}`
              }
            >
              {isCurrentlyPlaying ? '❚❚' : '▶'}
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={`row-card ${isActive ? 'row-card--active' : ''}`.trim()}>
      <Link to={`/song/${song.id}`} className="row-card__main">
        <img
          src={song.cover}
          alt={`Portada de ${song.title}`}
          className="row-card__cover"
        />
        <div className="row-card__info">
          <h3 className="row-card__title">{song.title}</h3>
          <p className="row-card__subtitle">
            {song.artist}
            <span className="row-card__mobile-meta">
              {' '}
              · {song.genre}
              {variant === 'library' ? ` · ${song.duration}` : ''}
            </span>
          </p>
        </div>
      </Link>

      {variant === 'search' && (
        <span className="row-card__genre-col">{song.genre}</span>
      )}

      {variant === 'search' && (
        <span className="row-card__duration">{song.duration}</span>
      )}

      <div className="row-card__actions">
        {variant === 'search' && onToggleFavorite && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleFavorite(song.id)}
            aria-label={
              song.isFavorite
                ? `Quitar ${song.title} de favoritos`
                : `Agregar ${song.title} a favoritos`
            }
            className={`circle-btn ${song.isFavorite ? 'circle-btn--active' : ''}`.trim()}
          >
            {song.isFavorite ? '♥' : '♡'}
          </Button>
        )}

        {variant === 'library' && (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelect(song.id)}
              aria-label={
                isCurrentlyPlaying
                  ? `Pausar ${song.title}`
                  : `Reproducir ${song.title}`
              }
              className={`circle-btn ${isCurrentlyPlaying ? 'circle-btn--active' : ''}`.trim()}
            >
              {isCurrentlyPlaying ? '❚❚' : '▶'}
            </Button>

            {onRemove && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove(song.id)}
                aria-label={`Quitar ${song.title} de la biblioteca`}
                className="circle-btn"
              >
                ×
              </Button>
            )}
          </>
        )}
      </div>
    </article>
  )
}
