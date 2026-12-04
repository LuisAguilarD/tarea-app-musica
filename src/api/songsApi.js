const createAbstractCover = (palette, variant = 'orb') => {
  const [c1, c2, c3, bg] = palette
  let shapes

  if (variant === 'orb') {
    shapes = `
      <radialGradient id="rg" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0.95" />
        <stop offset="55%" stop-color="${c2}" stop-opacity="0.7" />
        <stop offset="100%" stop-color="${bg}" stop-opacity="0" />
      </radialGradient>
      <circle cx="100" cy="96" r="76" fill="url(#rg)" />
      <ellipse cx="102" cy="100" rx="68" ry="34" transform="rotate(-28 102 100)" fill="none" stroke="${c3}" stroke-width="6" stroke-opacity="0.7" />
      <ellipse cx="98" cy="100" rx="64" ry="28" transform="rotate(34 98 100)" fill="none" stroke="${c1}" stroke-width="4" stroke-opacity="0.8" />
    `
  } else if (variant === 'crystal') {
    shapes = `
      <polygon points="100,24 148,74 118,156 58,128" fill="${c1}" fill-opacity="0.75" />
      <polygon points="94,40 164,104 92,166 42,92" fill="${c2}" fill-opacity="0.65" />
      <polygon points="102,58 134,104 98,144 68,98" fill="${c3}" fill-opacity="0.85" />
    `
  } else if (variant === 'waves') {
    shapes = `
      <path d="M0,44 Q50,18 100,48 T200,42 L200,200 L0,200 Z" fill="${c1}" fill-opacity="0.8" />
      <path d="M0,88 Q55,58 105,94 T200,84 L200,200 L0,200 Z" fill="${c2}" fill-opacity="0.82" />
      <path d="M0,134 Q50,104 110,142 T200,130 L200,200 L0,200 Z" fill="${c3}" fill-opacity="0.85" />
    `
  } else if (variant === 'rings') {
    shapes = `
      <circle cx="100" cy="100" r="82" fill="none" stroke="${c1}" stroke-width="3" stroke-opacity="0.45" />
      <circle cx="100" cy="100" r="66" fill="none" stroke="${c2}" stroke-width="4" stroke-opacity="0.65" />
      <circle cx="100" cy="100" r="50" fill="none" stroke="${c1}" stroke-width="4" stroke-opacity="0.8" />
      <circle cx="100" cy="100" r="34" fill="none" stroke="${c3}" stroke-width="5" stroke-opacity="0.9" />
      <circle cx="100" cy="100" r="16" fill="${c2}" fill-opacity="0.85" />
    `
  } else {
    shapes = `
      <rect x="28" y="34" width="66" height="66" rx="14" transform="rotate(14 61 67)" fill="${c1}" fill-opacity="0.8" />
      <rect x="78" y="42" width="72" height="72" rx="18" transform="rotate(-18 114 78)" fill="${c2}" fill-opacity="0.75" />
      <circle cx="106" cy="118" r="44" fill="${c3}" fill-opacity="0.72" />
    `
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="${bg}" />
      ${shapes}
    </svg>
  `.trim()

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const MELODIES = [
  [220.0, 261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63],
  [174.61, 220.0, 261.63, 329.63, 349.23, 329.63, 261.63, 220.0],
  [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63],
  [164.81, 246.94, 329.63, 392.0, 493.88, 392.0, 329.63, 246.94],
  [196.0, 246.94, 293.66, 329.63, 392.0, 329.63, 293.66, 246.94],
]

const writeAscii = (view, offset, text) => {
  for (let i = 0; i < text.length; i += 1) {
    view.setUint8(offset + i, text.charCodeAt(i))
  }
}

const createAudioTrack = (notes, noteDuration = 0.55) => {
  const sampleRate = 22050
  const totalSeconds = notes.length * noteDuration
  const sampleCount = Math.floor(sampleRate * totalSeconds)
  const buffer = new ArrayBuffer(44 + sampleCount * 2)
  const view = new DataView(buffer)

  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + sampleCount * 2, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeAscii(view, 36, 'data')
  view.setUint32(40, sampleCount * 2, true)

  const samplesPerNote = Math.floor(sampleRate * noteDuration)

  for (let i = 0; i < sampleCount; i += 1) {
    const noteIndex = Math.min(Math.floor(i / samplesPerNote), notes.length - 1)
    const noteOffset = i - noteIndex * samplesPerNote
    const localTime = noteOffset / sampleRate
    const freq = notes[noteIndex]

    const attack = Math.min(1, localTime / 0.03)
    const release = Math.exp(-3.2 * (localTime / noteDuration))
    const envelope = attack * release

    const fundamental = Math.sin(2 * Math.PI * freq * localTime)
    const harmonic = 0.25 * Math.sin(2 * Math.PI * (freq * 1.5) * localTime)
    const sample = Math.max(-1, Math.min(1, (fundamental + harmonic) * envelope * 0.25))

    view.setInt16(44 + i * 2, sample * 32767, true)
  }

  const blob = new Blob([buffer], { type: 'audio/wav' })
  return URL.createObjectURL(blob)
}

const audioCache = new Map()

export const buildSongAudio = (seed = 'kodigo') => {
  const index =
    String(seed)
      .split('')
      .reduce((acc, char) => acc + char.charCodeAt(0), 0) % MELODIES.length

  if (!audioCache.has(index)) {
    audioCache.set(index, createAudioTrack(MELODIES[index]))
  }

  return audioCache.get(index)
}

export const GENRES = ['Pop', 'Rock', 'Urbano', 'Electrónica', 'Indie', 'Jazz']

const DEFAULT_SONGS = [
  {
    id: 'song-1',
    title: 'Órbita Nocturna',
    artist: 'Valeria Solís',
    album: 'Frecuencia Cero',
    genre: 'Electrónica',
    year: 2025,
    duration: '3:48',
    popularity: 98,
    description:
      'Sintetizadores cálidos y percusión minimalista diseñados para acompañar tus sesiones nocturnas.',
    albumDescription:
      'Un viaje sonoro de cinco pistas grabadas con sintetizadores analógicos y texturas ambientales pensadas para escuchar de principio a fin.',
    tracks: [
      { id: 'song-1-t1', number: '01', title: 'Señal de Entrada', duration: '3:15' },
      { id: 'song-1', number: '02', title: 'Órbita Nocturna', duration: '3:48' },
      { id: 'song-1-t3', number: '03', title: 'Viento Solar', duration: '4:02' },
      { id: 'song-1-t4', number: '04', title: 'Eco en la Bruma', duration: '3:49' },
      { id: 'song-1-t5', number: '05', title: 'Última Frecuencia', duration: '3:48' },
    ],
    cover: createAbstractCover(['#a855f7', '#ec4899', '#6366f1', '#0d0d16'], 'orb'),
    audioUrl: buildSongAudio('Órbita Nocturna'),
    featured: true,
    isFavorite: true,
  },
  {
    id: 'song-2',
    title: 'Luces de Neón',
    artist: 'Mateo Vega',
    album: 'Ciudad Eléctrica',
    genre: 'Pop',
    year: 2025,
    duration: '3:24',
    popularity: 95,
    description: 'Melodías brillantes y ritmo bailable inspirados en la vida nocturna.',
    albumDescription:
      'Colección pop con sintetizadores luminosos y coros pegadizos producida en 2025.',
    tracks: [
      { id: 'song-2-t1', number: '01', title: 'Avenida Central', duration: '3:10' },
      { id: 'song-2', number: '02', title: 'Luces de Neón', duration: '3:24' },
      { id: 'song-2-t3', number: '03', title: 'Reflejos', duration: '3:41' },
    ],
    cover: createAbstractCover(['#22d3ee', '#e879f9', '#38bdf8', '#090b1a'], 'crystal'),
    audioUrl: buildSongAudio('Luces de Neón'),
    featured: false,
    isFavorite: false,
  },
  {
    id: 'song-3',
    title: 'Bruma de Abril',
    artist: 'Clara Mendoza',
    album: 'Estaciones',
    genre: 'Indie',
    year: 2025,
    duration: '4:05',
    popularity: 91,
    description: 'Guitarras suaves y atmósferas orgánicas para tardes tranquilas.',
    albumDescription:
      'Grabado en formato acústico íntimo con arreglos de cuerdas y percusión ligera.',
    tracks: [
      { id: 'song-3', number: '01', title: 'Bruma de Abril', duration: '4:05' },
      { id: 'song-3-t2', number: '02', title: 'Hojas de Otoño', duration: '3:52' },
      { id: 'song-3-t3', number: '03', title: 'Lluvia Clara', duration: '4:18' },
    ],
    cover: createAbstractCover(['#f59e0b', '#d97706', '#78350f', '#2e1a12'], 'waves'),
    audioUrl: buildSongAudio('Bruma de Abril'),
    featured: false,
    isFavorite: true,
  },
  {
    id: 'song-4',
    title: 'Pulso Eléctrico',
    artist: 'Nora Briseño',
    album: 'Circuito Vivo',
    genre: 'Electrónica',
    year: 2025,
    duration: '4:12',
    popularity: 89,
    description: 'Ondas hipnóticas y bajos profundos con precisión electrónica.',
    albumDescription:
      'Exploración rítmica de sintetizadores modulares y secuencias espaciales.',
    tracks: [
      { id: 'song-4', number: '01', title: 'Pulso Eléctrico', duration: '4:12' },
      { id: 'song-4-t2', number: '02', title: 'Voltaje', duration: '3:58' },
      { id: 'song-4-t3', number: '03', title: 'Horizonte Verde', duration: '4:20' },
    ],
    cover: createAbstractCover(['#10b981', '#06b6d4', '#34d399', '#031510'], 'rings'),
    audioUrl: buildSongAudio('Pulso Eléctrico'),
    featured: false,
    isFavorite: true,
  },
  {
    id: 'song-5',
    title: 'Eclipse Dorado',
    artist: 'Dante Ríos',
    album: 'Solsticio',
    genre: 'Urbano',
    year: 2025,
    duration: '2:58',
    popularity: 87,
    description: 'Ritmos urbanos contemporáneos con producción cálida y envolvente.',
    albumDescription:
      'EP de tres cortes con beats modernos y bajos contundentes.',
    tracks: [
      { id: 'song-5', number: '01', title: 'Eclipse Dorado', duration: '2:58' },
      { id: 'song-5-t2', number: '02', title: 'Oro y Sombra', duration: '3:12' },
    ],
    cover: createAbstractCover(['#fbbf24', '#f97316', '#fde68a', '#120d08'], 'orb'),
    audioUrl: buildSongAudio('Eclipse Dorado'),
    featured: false,
    isFavorite: false,
  },
  {
    id: 'song-6',
    title: 'Café Terciopelo',
    artist: 'Trío Aura',
    album: 'Medianoche en el Club',
    genre: 'Jazz',
    year: 2024,
    duration: '5:14',
    popularity: 84,
    description: 'Improvisación elegante de piano, contrabajo y batería con escobillas.',
    albumDescription:
      'Sesión en vivo capturada en una sola toma con sonido cálido de estudio.',
    tracks: [
      { id: 'song-6', number: '01', title: 'Café Terciopelo', duration: '5:14' },
      { id: 'song-6-t2', number: '02', title: 'Nota Azul', duration: '4:44' },
    ],
    cover: createAbstractCover(['#14b8a6', '#f59e0b', '#f43f5e', '#1e293b'], 'blocks'),
    audioUrl: buildSongAudio('Café Terciopelo'),
    featured: false,
    isFavorite: true,
  },
  {
    id: 'song-7',
    title: 'Horizonte Violeta',
    artist: 'Sonia Paredes',
    album: 'Ecos del Aire',
    genre: 'Rock',
    year: 2025,
    duration: '3:37',
    popularity: 82,
    description: 'Guitarras atmosféricas y energía rock alternativa de gran formato.',
    albumDescription:
      'Álbum debut de rock alternativo con paisajes sonoros amplios.',
    tracks: [
      { id: 'song-7', number: '01', title: 'Horizonte Violeta', duration: '3:37' },
      { id: 'song-7-t2', number: '02', title: 'Cruce de Caminos', duration: '3:55' },
    ],
    cover: createAbstractCover(['#8b5cf6', '#ec4899', '#38bdf8', '#0d0b18'], 'orb'),
    audioUrl: buildSongAudio('Horizonte Violeta'),
    featured: false,
    isFavorite: false,
  },
]

export const buildSongCover = () =>
  createAbstractCover(['#7c4dff', '#ec4899', '#22d3ee', '#0d0d16'], 'orb')

export async function fetchSongs() {
  const apiUrl = import.meta.env.VITE_API_URL

  if (apiUrl) {
    const response = await fetch(`${apiUrl}/songs`)
    if (!response.ok) {
      throw new Error('No se pudieron cargar las canciones.')
    }
    const data = await response.json()
    if (!Array.isArray(data)) {
      return DEFAULT_SONGS
    }
    return data.map((song) => ({
      ...song,
      audioUrl: song.audioUrl || buildSongAudio(song.title),
    }))
  }

  return Promise.resolve(DEFAULT_SONGS)
}
