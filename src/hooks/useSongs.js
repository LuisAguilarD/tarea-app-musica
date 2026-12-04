import { useCallback, useEffect, useState } from 'react'
import { buildSongAudio, buildSongCover, fetchSongs } from '../api/songsApi.js'

export function useSongs() {
  const [songs, setSongs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentSongId, setCurrentSongId] = useState(null)
  const [activeTrackId, setActiveTrackId] = useState(null)
  const [recentIds, setRecentIds] = useState(['song-1', 'song-4', 'song-3'])
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadSongs = async () => {
      try {
        const data = await fetchSongs()
        if (!isMounted) return
        setSongs(data)
        setCurrentSongId((prev) => prev ?? data[0]?.id ?? null)
        setActiveTrackId((prev) => prev ?? data[0]?.id ?? null)
      } catch (err) {
        if (!isMounted) return
        setError(err instanceof Error ? err.message : 'Error al cargar el catalogo.')
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadSongs()

    return () => {
      isMounted = false
    }
  }, [])

  const currentSong = songs.find((song) => song.id === currentSongId) || songs[0] || null

  const pushRecent = (songId) => {
    setRecentIds((prev) => [songId, ...prev.filter((id) => id !== songId)])
  }

  const selectSong = (songId, trackId = null) => {
    const resolvedTrackId = trackId || songId

    if (songId === currentSongId && resolvedTrackId === activeTrackId) {
      setIsPlaying((prev) => !prev)
      return
    }

    setCurrentSongId(songId)
    setActiveTrackId(resolvedTrackId)
    setIsPlaying(true)
    pushRecent(songId)
  }

  const togglePlay = () => {
    if (!currentSong) return
    setIsPlaying((prev) => !prev)
  }

  const pausePlayback = useCallback(() => {
    setIsPlaying(false)
  }, [])

  const playNext = () => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((song) => song.id === currentSong?.id)
    const nextSong = songs[(currentIndex + 1) % songs.length]
    setCurrentSongId(nextSong.id)
    setActiveTrackId(nextSong.id)
    setIsPlaying(true)
    pushRecent(nextSong.id)
  }

  const playPrevious = () => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((song) => song.id === currentSong?.id)
    const prevSong = songs[(currentIndex - 1 + songs.length) % songs.length]
    setCurrentSongId(prevSong.id)
    setActiveTrackId(prevSong.id)
    setIsPlaying(true)
    pushRecent(prevSong.id)
  }

  const toggleFavorite = (songId) => {
    setSongs((prev) =>
      prev.map((song) =>
        song.id === songId ? { ...song, isFavorite: !song.isFavorite } : song
      )
    )
  }

  const removeSong = (songId) => {
    setSongs((prev) => prev.filter((song) => song.id !== songId))
    setRecentIds((prev) => prev.filter((id) => id !== songId))
    if (currentSongId === songId) {
      setIsPlaying(false)
      setCurrentSongId(null)
    }
  }

  const addSong = ({ title, artist, album, genre, duration }) => {
    const cleanTitle = title.trim()
    const cleanDuration = duration.trim()
    const songId = `song-${Date.now()}`

    const newSong = {
      id: songId,
      title: cleanTitle,
      artist: artist.trim(),
      album: album.trim(),
      genre: genre || 'Electrónica',
      year: new Date().getFullYear(),
      duration: cleanDuration,
      popularity: 80,
      description: `Agregada manualmente al álbum ${album.trim()}.`,
      albumDescription: `Álbum ${album.trim()} añadido a tu biblioteca personal de Kodigo Music.`,
      tracks: [{ id: songId, number: '01', title: cleanTitle, duration: cleanDuration }],
      cover: buildSongCover(),
      audioUrl: buildSongAudio(cleanTitle),
      featured: false,
      isFavorite: true,
    }

    setSongs((prev) => [newSong, ...prev])
    setCurrentSongId(newSong.id)
    setActiveTrackId(newSong.id)
    setIsPlaying(true)
    pushRecent(newSong.id)
  }

  return {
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
  }
}
