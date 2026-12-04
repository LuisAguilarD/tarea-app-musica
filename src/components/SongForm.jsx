import { useState } from 'react'
import { GENRES } from '../api/songsApi.js'
import { useForm } from '../hooks/useForm.js'
import { Button } from './Button.jsx'
import { Input } from './Input.jsx'

const INITIAL_VALUES = {
  title: '',
  artist: '',
  album: '',
  genre: 'Electrónica',
  duration: '',
}

const DURATION_PATTERN = /^\d{1,2}:[0-5]\d$/

function validateSong(values) {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'Este campo es obligatorio'
  }

  if (!values.artist.trim()) {
    errors.artist = 'Este campo es obligatorio'
  }

  if (!values.album.trim()) {
    errors.album = 'Este campo es obligatorio'
  }

  if (!values.duration.trim()) {
    errors.duration = 'Este campo es obligatorio'
  } else if (!DURATION_PATTERN.test(values.duration.trim())) {
    errors.duration = 'Usa el formato mm:ss (ej. 3:42)'
  }

  return errors
}

export function SongForm({ onAddSong, onClose }) {
  const [submittedMessage, setSubmittedMessage] = useState('')
  const {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    markAllTouched,
    resetForm,
  } = useForm(INITIAL_VALUES, validateSong)

  const hasVisibleErrors = Object.keys(touched).length > 0 && !isValid

  const handleFieldChange = (event) => {
    if (submittedMessage) {
      setSubmittedMessage('')
    }
    handleChange(event)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    markAllTouched()

    if (!isValid) {
      setSubmittedMessage('')
      return
    }

    onAddSong(values)
    resetForm()
    setSubmittedMessage('Canción guardada en tu biblioteca.')
  }

  return (
    <form className="song-form" onSubmit={handleSubmit} noValidate>
      <div className="song-form__header">
        <h2 className="song-form__title">Nueva canción</h2>
        {onClose && (
          <button
            type="button"
            className="circle-btn song-form__close"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            ×
          </button>
        )}
      </div>

      <Input
        name="title"
        label="Título"
        placeholder="Ecos del Sur"
        value={values.title}
        onChange={handleFieldChange}
        onBlur={handleBlur}
        error={touched.title ? errors.title : ''}
        required
      />

      <Input
        name="artist"
        label="Artista"
        placeholder="Nombre del artista"
        value={values.artist}
        onChange={handleFieldChange}
        onBlur={handleBlur}
        error={touched.artist ? errors.artist : ''}
        required
      />

      <Input
        name="album"
        label="Álbum"
        placeholder="Marea Alta"
        value={values.album}
        onChange={handleFieldChange}
        onBlur={handleBlur}
        error={touched.album ? errors.album : ''}
        required
      />

      <div className="song-form__split">
        <div className="field">
          <label className="field__label" htmlFor="genre">
            Género
          </label>
          <select
            id="genre"
            name="genre"
            value={values.genre}
            onChange={handleFieldChange}
            className="field__input field__select"
          >
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <Input
          name="duration"
          label="Duración"
          placeholder="3:42"
          value={values.duration}
          onChange={handleFieldChange}
          onBlur={handleBlur}
          error={touched.duration ? errors.duration : ''}
          required
        />
      </div>

      <Button
        type="submit"
        variant={isValid ? 'primary' : 'secondary'}
        disabled={hasVisibleErrors}
        className="song-form__submit"
      >
        Guardar canción
      </Button>

      {submittedMessage && (
        <p className="song-form__status" role="status">
          {submittedMessage}
        </p>
      )}
    </form>
  )
}
