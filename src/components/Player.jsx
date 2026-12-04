import { useEffect, useRef } from 'react'
import { Button } from './Button.jsx'

export function Player({
  currentSong,
  isPlaying,
  onTogglePlay,
  onPause,
  onNext,
  onPrevious,
}) {
  const audioRef = useRef(null)
  const lastSongIdRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentSong?.audioUrl) {
      return
    }

    if (lastSongIdRef.current !== currentSong.id) {
      audio.currentTime = 0
      lastSongIdRef.current = currentSong.id
    }

    if (isPlaying) {
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          onPause?.()
        })
      }
    } else {
      audio.pause()
    }
  }, [currentSong?.id, currentSong?.audioUrl, isPlaying, onPause])

  if (!currentSong) {
    return null
  }

  return (
    <footer className={`player ${isPlaying ? 'player--playing' : ''}`.trim()} aria-label="Reproductor">
      <audio
        ref={audioRef}
        src={currentSong.audioUrl}
        preload="auto"
        onEnded={onNext}
      />

      {isPlaying && (
        <div className="player__bar">
          <div className="player__track">
            <img
              src={currentSong.cover}
              alt={`Portada de ${currentSong.title}`}
              className="player__cover"
            />
            <div className="player__details">
              <p className="player__title">{currentSong.title}</p>
              <p className="player__artist">
                {currentSong.artist} · {currentSong.duration}
              </p>
            </div>
          </div>

          <div className="player__controls">
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrevious}
              aria-label="Canción anterior"
            >
              ⏮
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onTogglePlay}
              aria-label="Pausar canción"
            >
              Pausar
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onNext}
              aria-label="Siguiente canción"
            >
              ⏭
            </Button>
          </div>
        </div>
      )}
    </footer>
  )
}
