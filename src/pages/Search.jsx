import { useState } from 'react'
import { GENRES } from '../api/songsApi.js'
import { Input } from '../components/Input.jsx'
import { SongCard } from '../components/SongCard.jsx'

const SORT_OPTIONS = [
  { key: 'popularity', label: 'Más populares', labelShort: 'Popularidad' },
  { key: 'title', label: 'Título A-Z', labelShort: 'Título' },
]

export function Search({
  songs,
  isLoading,
  error,
  currentSong,
  isPlaying,
  onSelectSong,
  onToggleFavorite,
}) {
  const [query, setQuery] = useState('')
  const [genreFilter, setGenreFilter] = useState('Todos')
  const [onlyYear2025, setOnlyYear2025] = useState(false)
  const [sortIndex, setSortIndex] = useState(0)

  const currentSort = SORT_OPTIONS[sortIndex]
  const genreOptions = ['Todos', ...GENRES]

  const cycleGenre = () => {
    const idx = genreOptions.indexOf(genreFilter)
    setGenreFilter(genreOptions[(idx + 1) % genreOptions.length])
  }

  const normalizedQuery = query.trim().toLowerCase()

  const filteredSongs = songs
    .filter((song) => {
      if (genreFilter !== 'Todos' && song.genre !== genreFilter) {
        return false
      }
      if (onlyYear2025 && song.year !== 2025) {
        return false
      }
      if (!normalizedQuery) {
        return true
      }
      return (
        song.title.toLowerCase().includes(normalizedQuery) ||
        song.artist.toLowerCase().includes(normalizedQuery) ||
        song.genre.toLowerCase().includes(normalizedQuery)
      )
    })
    .sort((a, b) => {
      if (currentSort.key === 'title') {
        return a.title.localeCompare(b.title)
      }
      return (b.popularity || 0) - (a.popularity || 0)
    })

  return (
    <div className="page">
      <header>
        <h1 className="page-title page-title--desktop">Buscador de canciones</h1>
        <h1 className="page-title page-title--mobile">Buscar</h1>
      </header>

      <div className="search-toolbar">
        <div className="search-toolbar__input">
          <Input
            name="search-query"
            placeholder="Busca canciones o artistas"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            hasIcon
          />
        </div>

        <div className="search-toolbar__pills">
          <button
            type="button"
            className="pill-btn pill-btn--active"
            onClick={cycleGenre}
          >
            Género: {genreFilter}
          </button>
          <button
            type="button"
            className={`pill-btn ${onlyYear2025 ? 'pill-btn--active' : ''}`.trim()}
            onClick={() => setOnlyYear2025((prev) => !prev)}
          >
            Año: {onlyYear2025 ? '2025' : 'Todos'}
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => setSortIndex((prev) => (prev + 1) % SORT_OPTIONS.length)}
          >
            ⇅ {currentSort.label}
          </button>
        </div>
      </div>

      <div className="section-row">
        <span className="section-count">
          {filteredSongs.length} {filteredSongs.length === 1 ? 'resultado' : 'resultados'}
        </span>
        <span className="section-count">Orden: {currentSort.labelShort}</span>
      </div>

      {isLoading && <p className="state-message">Cargando canciones...</p>}

      {!isLoading && error && (
        <p className="state-message" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && filteredSongs.length === 0 && (
        <p className="state-message">No hay canciones que coincidan con tu búsqueda.</p>
      )}

      {!isLoading && !error && filteredSongs.length > 0 && (
        <div className="rows-list">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              variant="search"
              isActive={currentSong?.id === song.id}
              isPlaying={isPlaying}
              onSelect={onSelectSong}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
