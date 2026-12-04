import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GENRES } from '../api/songsApi.js'
import { Button } from '../components/Button.jsx'
import { SongCard } from '../components/SongCard.jsx'

export function Home({
  songs,
  isLoading,
  error,
  currentSong,
  isPlaying,
  onSelectSong,
}) {
  const [selectedGenre, setSelectedGenre] = useState('')

  const featuredSong = songs.find((song) => song.featured) || songs[0] || null
  const catalogSongs = songs.filter((song) => song.id !== featuredSong?.id)
  const visibleSongs = selectedGenre
    ? songs.filter((song) => song.genre === selectedGenre)
    : catalogSongs

  const isFeaturedPlaying =
    Boolean(featuredSong) && currentSong?.id === featuredSong.id && isPlaying

  const handleGenreToggle = (genre) => {
    setSelectedGenre((prev) => (prev === genre ? '' : genre))
  }

  return (
    <div className="page">
      <header className="home-header">
        <div>
          <p className="status-badge status-badge--mobile">
            <span className="status-dot" aria-hidden="true" />
            <span>Datos actualizados</span>
          </p>
          <h1 className="page-title">Buenas tardes</h1>
          <p className="page-subtitle">
            Explora lo más escuchado y tus lanzamientos destacados de la semana.
          </p>
        </div>

        <div className="home-header__right">
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Datos actualizados</span>
          </span>
          <div className="mobile-brand-pill">
            <span className="mobile-brand-pill__badge">Kodigo</span>
            <span className="profile-chip__avatar" aria-hidden="true">
              KM
            </span>
          </div>
        </div>
      </header>

      {isLoading && <p className="state-message">Cargando catálogo...</p>}

      {!isLoading && error && (
        <p className="state-message" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && featuredSong && (
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="section-title">
            Destacado de la semana
          </h2>

          <article className="featured-card">
            <div className="featured-card__top">
              <Link to={`/song/${featuredSong.id}`} className="featured-card__cover-wrap">
                <img
                  src={featuredSong.cover}
                  alt={`Portada de ${featuredSong.title}`}
                  className="featured-card__cover"
                />
              </Link>

              <div className="featured-card__meta">
                <div className="featured-card__badges">
                  <span className="genre-badge">{featuredSong.genre}</span>
                  <span className="featured-card__year">
                    {featuredSong.year} · {featuredSong.duration}
                  </span>
                </div>
                <Link to={`/song/${featuredSong.id}`} className="featured-card__title">
                  {featuredSong.title}
                </Link>
                <p className="featured-card__artist">{featuredSong.artist}</p>
                <p className="featured-card__desc featured-card__desc--desktop">
                  {featuredSong.description}
                </p>
                <div className="featured-card__action featured-card__action--desktop">
                  <Button onClick={() => onSelectSong(featuredSong.id)}>
                    {isFeaturedPlaying ? '❚❚ Pausar' : '▶ Reproducir'}
                  </Button>
                </div>
              </div>
            </div>

            <p className="featured-card__desc featured-card__desc--mobile">
              {featuredSong.description}
            </p>
            <div className="featured-card__action featured-card__action--mobile">
              <Button
                onClick={() => onSelectSong(featuredSong.id)}
                className="featured-card__btn-mobile"
              >
                {isFeaturedPlaying ? '❚❚ Pausar' : '▶ Reproducir'}
              </Button>
            </div>
          </article>
        </section>
      )}

      <div className="genre-strip" role="group" aria-label="Filtrar por género">
        {GENRES.map((genre) => {
          const isActive = selectedGenre === genre || (!selectedGenre && genre === 'Pop')
          return (
            <button
              key={genre}
              type="button"
              onClick={() => handleGenreToggle(genre)}
              className={`pill-btn ${
                selectedGenre === genre
                  ? 'pill-btn--active'
                  : isActive
                    ? 'pill-btn--highlight'
                    : ''
              }`.trim()}
            >
              {genre}
            </button>
          )
        })}
      </div>

      {!isLoading && !error && (
        <section aria-labelledby="popular-heading">
          <div className="section-row">
            <h2 id="popular-heading" className="section-title">
              Lo más escuchado
            </h2>
            <span className="section-count">
              {visibleSongs.length} {visibleSongs.length === 1 ? 'canción' : 'canciones'}
            </span>
          </div>

          {visibleSongs.length === 0 ? (
            <p className="state-message">No hay canciones en este género.</p>
          ) : (
            <div className="cards-grid">
              {visibleSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  variant="grid"
                  isActive={currentSong?.id === song.id}
                  isPlaying={isPlaying}
                  onSelect={onSelectSong}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
