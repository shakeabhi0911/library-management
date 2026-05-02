import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'

const AddBookPage = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const editBook = location.state?.book || null
  const isEditing = Boolean(id && editBook)

  const [formData, setFormData] = useState({
    title: editBook?.title || '',
    author: editBook?.author || '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(
    editBook?.image ? `/uploads/${editBook.image}` : null
  )
  const [loading, setLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  useEffect(() => {
    document.title = isEditing
      ? 'Edit Book – Library Management System'
      : 'Add Book – Library Management System'
  }, [isEditing])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleRemoveImage = () => {
    setImageFile(null)
    setPreview(null)
    document.getElementById('image').value = ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title.trim() || !formData.author.trim()) {
      setAlert({ type: 'error', text: 'Please fill in both Title and Author fields.' })
      return
    }

    setLoading(true)
    setAlert(null)

    const fd = new FormData()
    fd.append('title', formData.title.trim())
    fd.append('author', formData.author.trim())
    if (imageFile) fd.append('image', imageFile)

    try {
      const url = isEditing ? `/api/books/${id}` : '/api/books'
      const method = isEditing ? 'PUT' : 'POST'

      const res = await fetch(url, { method, body: fd })
      const data = await res.json()

      if (res.ok) {
        setAlert({ type: 'success', text: data.message })
        if (!isEditing) {
          setFormData({ title: '', author: '' })
          setImageFile(null)
          setPreview(null)
          document.getElementById('image').value = ''
        }
        setTimeout(() => navigate('/books'), 1600)
      } else {
        setAlert({ type: 'error', text: data.error || 'Something went wrong.' })
      }
    } catch {
      setAlert({
        type: 'error',
        text: 'Network error. Make sure the backend server is running on port 5000.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-book-page">
      <div className="form-card">
        <h1 className="form-title">
          {isEditing ? '✏️ Edit Book' : '➕ Add New Book'}
        </h1>
        <p className="form-subtitle">
          {isEditing
            ? 'Update the details of this book below.'
            : 'Fill in the form to add a book to the library. If the book already exists, its request count will be incremented.'}
        </p>

        {alert && (
          <div className={`form-alert form-alert-${alert.type}`}>
            {alert.type === 'success' ? '✅' : '⚠️'} {alert.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">
              Book Title <span className="required">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Frankenstein"
              autoComplete="off"
              required
            />
          </div>

          {/* Author */}
          <div className="form-group">
            <label htmlFor="author">
              Author <span className="required">*</span>
            </label>
            <input
              id="author"
              name="author"
              type="text"
              value={formData.author}
              onChange={handleChange}
              placeholder="e.g. Mary Shelley"
              autoComplete="off"
              required
            />
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label htmlFor="image">Book Cover Image</label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file-input"
            />
            <label htmlFor="image" className="file-label">
              {preview ? '🔄 Change Image' : '📷 Upload Cover Image'}
            </label>
            <span className="file-hint">JPEG, PNG, GIF, WebP · Max 5 MB</span>

            {preview && (
              <div className="image-preview-box">
                <img src={preview} alt="Book cover preview" />
                <button
                  type="button"
                  className="remove-image-btn"
                  onClick={handleRemoveImage}
                  title="Remove image"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading
                ? 'Saving…'
                : isEditing
                ? '💾 Update Book'
                : '➕ Add Book'}
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate('/books')}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBookPage
