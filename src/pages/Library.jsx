import { useRef, useState } from 'react'
import { Button } from '../components/Button.jsx'
import { SongCard } from '../components/SongCard.jsx'
import { SongForm } from '../components/SongForm.jsx'

const LIBRARY_TABS = [
  { id: 'favorites', label: 'Favoritas' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'recents', label: 'Recientes' },
]

export function Library({
  songs,
  recentIds,
  isLoading,
  error,
  currentSong,
  isPlaying,
  onSelectSong,
  onRemoveSong,
  onAddSong,
}) {
  const [activeTab, setActiveTab] = useState('favorites')
  const [showForm, setShowForm] = useState(true)
  const formPanelRef = useRef(null)

  const handleOpenForm = () => {
    setShowForm(true)
    formPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  let visibleSongs = songs
  if (activeTab === 'favorites') {
    visibleSongs = songs.filter((song) => song.isFavorite)
  } else if (activeTab === 'recents') {
    visibleSongs = recentIds
      .map((id) => songs.find((song) => song.id === id))
      .filter(Boolean)
  }

  return (
    <div className="page">
      <header className="library-header">
        <div className="library-header__titles">
          <h1 className="page-title">Mi Biblioteca</h1>
          <span className="section-count">
            {songs.length} {songs.length === 1 ? 'canción guardada' : 'canciones guardadas'}
          </span>
        </div>

        <Button onClick={handleOpenForm} className="library-header__cta">
          + Agregar canción
        </Button>
      </header>

      <div className="library-layout">
        <section className="library-layout__list" aria-labelledby="library-tabs-heading">
          <h2 id="library-tabs-heading" className="sr-only">
            Colecciones de la biblioteca
          </h2>

          <div className="segmented-tabs" role="tablist" aria-label="Categorías">
            {LIBRARY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`segmented-tabs__btn ${
                  activeTab === tab.id ? 'segmented-tabs__btn--active' : ''
                }`.trim()}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {isLoading && <p className="state-message">Cargando biblioteca...</p>}

          {!isLoading && error && (
            <p className="state-message" role="alert">
              {error}
            </p>
          )}

          {!isLoading && !error && visibleSongs.length === 0 && (
            <p className="state-message">
              No hay canciones en esta sección todavía.
            </p>
          )}

          {!isLoading && !error && visibleSongs.length > 0 && (
            <div className="rows-list">
              {visibleSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  variant="library"
                  isActive={currentSong?.id === song.id}
                  isPlaying={isPlaying}
                  onSelect={onSelectSong}
                  onRemove={onRemoveSong}
                />
              ))}
            </div>
          )}
        </section>

        {showForm && (
          <aside className="library-layout__form" ref={formPanelRef}>
            <SongForm
              onAddSong={onAddSong}
              onClose={() => setShowForm(false)}
            />
          </aside>
        )}
      </div>

      {!showForm && (
        <Button onClick={handleOpenForm} className="library-fab">
          + Agregar canción
        </Button>
      )}
    </div>
  )
}
