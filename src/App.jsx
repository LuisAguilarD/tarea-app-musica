import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar.jsx'
import { Player } from './components/Player.jsx'
import { useSongs } from './hooks/useSongs.js'
import { Home } from './pages/Home.jsx'
import { Library } from './pages/Library.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { Search } from './pages/Search.jsx'
import { SongDetail } from './pages/SongDetail.jsx'

function App() {
  const {
    songs,
    isLoading,
    error,
    currentSong,
    activeTrackId,
    recentIds,
    isPlaying,
    selectSong,
    togglePlay,
    pausePlayback,
    playNext,
    playPrevious,
    toggleFavorite,
    removeSong,
    addSong,
  } = useSongs()

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                songs={songs}
                isLoading={isLoading}
                error={error}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onSelectSong={selectSong}
              />
            }
          />
          <Route
            path="/search"
            element={
              <Search
                songs={songs}
                isLoading={isLoading}
                error={error}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onSelectSong={selectSong}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/library"
            element={
              <Library
                songs={songs}
                recentIds={recentIds}
                isLoading={isLoading}
                error={error}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onSelectSong={selectSong}
                onRemoveSong={removeSong}
                onAddSong={addSong}
              />
            }
          />
          <Route
            path="/song/:id"
            element={
              <SongDetail
                songs={songs}
                currentSong={currentSong}
                activeTrackId={activeTrackId}
                isPlaying={isPlaying}
                onSelectSong={selectSong}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onPause={pausePlayback}
        onNext={playNext}
        onPrevious={playPrevious}
      />
    </div>
  )
}

export default App
