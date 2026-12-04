import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button.jsx'

export function SongDetail({
  songs,
  currentSong,
  activeTrackId,
  isPlaying,
  onSelectSong,
  onToggleFavorite,
}) {
  const { id } = useParams()
  const navigate = useNavigate()

  const song = songs.find((item) => item.id === id) || songs[0] || null

  if (!song) {
    return (
      <section className="state-message">
        <p>No se encontró la canción solicitada.</p>
        <Button onClick={() => navigate('/')}>Volver al inicio</Button>
      </section>
    )
  }

  const tracks =
    song.tracks && song.tracks.length > 0
      ? song.tracks
      : [{ id: song.id, number: '01', title: song.title, duration: song.duration }]

  const isCurrentSongPlaying = currentSong?.id === song.id && isPlaying

  return (
    <div className="page detail-page">
      <header className="detail-topbar">
        <div className="detail-topbar__left">
          <button
            type="button"
            className="circle-btn"
            onClick={() => navigate(-1)}
            aria-label="Volver"
          >
            ←
          </button>
          <span className="detail-topbar__crumb">Álbum · {song.album}</span>
        </div>

        <button
          type="button"
          className="circle-btn"
          onClick={() => onToggleFavorite(song.id)}
          aria-label="Opciones de favoritos"
        >
          ···
        </button>
      </header>

      <div className="detail-layout">
        <section className="detail-hero">
          <img
            src={song.cover}
            alt={`Portada de ${song.title}`}
            className="detail-hero__cover"
          />

          <span className="genre-badge">{song.genre}</span>
          <h1 className="detail-hero__title">{song.title}</h1>
          <p className="detail-hero__artist">{song.artist}</p>
          <p className="detail-hero__meta">
            {song.album} · {song.year} · {song.duration}
          </p>

          <div className="detail-hero__actions">
            <Button
              onClick={() => onSelectSong(song.id)}
              className="detail-hero__play"
            >
              {isCurrentSongPlaying ? '❚❚ Pausar' : '▶ Reproducir'}
            </Button>
            <button
              type="button"
              onClick={() => onToggleFavorite(song.id)}
              aria-label={
                song.isFavorite
                  ? `Quitar ${song.title} de favoritos`
                  : `Agregar ${song.title} a favoritos`
              }
              className={`circle-btn circle-btn--lg ${
                song.isFavorite ? 'circle-btn--active' : ''
              }`.trim()}
            >
              {song.isFavorite ? '♥' : '♡'}
            </button>
          </div>
        </section>

        <section className="detail-info">
          <div className="detail-about">
            <h2 className="section-title">Sobre el álbum</h2>
            <p className="detail-about__text">{song.albumDescription}</p>
          </div>

          <div className="detail-tracks">
            <div className="section-row">
              <h2 className="section-title">Canciones del álbum</h2>
              <span className="section-count">
                {tracks.length} {tracks.length === 1 ? 'pista' : 'pistas'} · {song.duration}
              </span>
            </div>

            <div className="tracklist">
              {tracks.map((track) => {
                const isTrackActive =
                  currentSong?.id === song.id && activeTrackId === track.id

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectSong(song.id, track.id)}
                    className={`track-row ${
                      isTrackActive ? 'track-row--active' : ''
                    }`.trim()}
                  >
                    <span className="track-row__num">
                      {isTrackActive && isPlaying ? 'ılı' : track.number}
                    </span>
                    <span className="track-row__title">{track.title}</span>
                    <span className="track-row__duration">{track.duration}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
