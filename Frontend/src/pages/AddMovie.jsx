
import React, { useRef, useState } from 'react'
import '../index.css'
import { createMovie } from '../api/movie.api.js'

function AddMovie() {
  const [form, setForm] = useState({
  title: '',
  description: '',
  releaseDate: '',
  duration: '',
  rating: '',
  format: '',
  language: '',
  genre: ''
});

  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle')
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]

    if (selectedFile) {
      setFile(selectedFile)
      setStatus('idle')
    }
  }

  const update = (field) => (e) => {
    setForm(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }

  const CreateMovie = async (e) => {
    e.preventDefault()

    if (!file) {
      setStatus('error')
      return
    }

    setBusy(true)
    setStatus('idle')

    try {
      const data = new FormData()

      Object.entries(form).forEach(([key, value]) => {
        data.append(key, value)
      })

      data.append('poster', file)

      const response = await createMovie(data)

      if (response?.ok === false) {
        throw new Error('Movie creation failed')
      }

      setStatus('success')
//      setForm({
//   title: '',
//   description: '',
//   releaseDate: '',
//   duration: '',
//   rating: '',
//   format: '',
//   language: '',
//   genre: ''
// });
      setFile(null)

      if (fileRef.current) {
        fileRef.current.value = ''
      }

    } catch (error) {
      console.error(error)
      setStatus('error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="add-movie-page">
      <div className="add-movie-header">
        <div>
          <span className="admin-eyebrow">MOVIE MANAGEMENT</span>
          <h1>Add New Movie</h1>
          <p>Add movie details and upload its poster to your collection.</p>
        </div>
      </div>

      <form className="add-movie-card" onSubmit={CreateMovie}>

        <div className="form-section">
          <h2>Movie Information</h2>
          <p>Enter the basic information about the movie.</p>

          <div className="form-group">
            <label htmlFor="movie-title">Movie Title</label>
            <input
              id="movie-title"
              type="text"
              placeholder="Enter movie title"
              value={form.title}
              onChange={update('title')}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="movie-description">Description</label>
            <textarea
              id="movie-description"
              placeholder="Write a short description of the movie..."
              value={form.description}
              onChange={update('description')}
              rows={4}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="release-date">Release Date</label>
              <input
                id="release-date"
                type="date"
                value={form.releaseDate}
                onChange={update('releaseDate')}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration (minutes)</label>
              <input
                id="duration"
                type="number"
                min="1"
                placeholder="e.g. 150"
                value={form.duration}
                onChange={update('duration')}
                required
              />
            </div>
          </div>
          <div className="form-row">
  <div className="form-group">
    <label htmlFor="rating">Rating (out of 10)</label>
    <input
      id="rating"
      type="number"
      min="0"
      max="10"
      step="0.1"
      placeholder="e.g. 8.5"
      value={form.rating}
      onChange={update('rating')}
      required
    />
  </div>

  <div className="form-group">
    <label htmlFor="format">Format</label>
    <select
      id="format"
      value={form.format}
      onChange={update('format')}
      required
    >
      <option value="">Select format</option>
      <option value="2D">2D</option>
      <option value="3D">3D</option>
      <option value="IMAX">IMAX</option>
      <option value="4DX">4DX</option>
    </select>
  </div>
</div>

<div className="form-row">
  <div className="form-group">
    <label htmlFor="language">Language</label>
    <select
      id="language"
      value={form.language}
      onChange={update('language')}
      required
    >
      <option value="">Select language</option>
      <option value="Hindi">Hindi</option>
      <option value="English">English</option>
      <option value="Bhojpuri">Bhojpuri</option>
      <option value="Tamil">Tamil</option>
      <option value="Telugu">Telugu</option>
      <option value="Malayalam">Malayalam</option>
      <option value="Kannada">Kannada</option>
      <option value="Bengali">Bengali</option>
      <option value="Marathi">Marathi</option>
    </select>
  </div>

  <div className="form-group">
    <label htmlFor="genre">Genre</label>
    <select
      id="genre"
      value={form.genre}
      onChange={update('genre')}
      required
    >
      <option value="">Select genre</option>
      <option value="Action">Action</option>
      <option value="Adventure">Adventure</option>
      <option value="Comedy">Comedy</option>
      <option value="Drama">Drama</option>
      <option value="Horror">Horror</option>
      <option value="Romance">Romance</option>
      <option value="Thriller">Thriller</option>
      <option value="Sci-Fi">Sci-Fi</option>
      <option value="Fantasy">Fantasy</option>
      <option value="Animation">Animation</option>
      <option value="Documentary">Documentary</option>
    </select>
  </div>
</div>
        </div>

        <div className="form-divider" />

        <div className="form-section">
          <h2>Movie Poster</h2>
          <p>Upload a high-quality poster for your movie.</p>

          <label className="poster-upload" htmlFor="poster">
            <span className="upload-icon">↑</span>
            <strong>Choose a poster image</strong>
            <span>PNG, JPG or WEBP</span>

            <input
              ref={fileRef}
              id="poster"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
            />
          </label>

          {file && (
            <div className="selected-file">
              <span>✓</span>
              <div>
                <strong>{file.name}</strong>
                <small>{(file.size / 1024).toFixed(2)} KB</small>
              </div>
            </div>
          )}
        </div>

        {status === 'success' && (
          <div className="form-message success-message">
            Movie created successfully!
          </div>
        )}

        {status === 'error' && (
          <div className="form-message error-message">
            {!file
              ? 'Please select a movie poster.'
              : 'Movie creation failed. Please try again.'}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="primary"
            disabled={busy}
          >
            {busy ? 'Creating Movie...' : 'Create Movie'}
          </button>
        </div>

      </form>
    </div>
  )
}

export default AddMovie
