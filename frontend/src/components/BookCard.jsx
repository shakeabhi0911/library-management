import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250" viewBox="0 0 200 250"><rect fill="%23e2e8f0" width="200" height="250"/><text fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" x="100" y="130">No Image</text></svg>'

const BookCard = ({ book, onRefresh }) => {
  const [requesting, setRequesting] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  const imageUrl = book.image ? `/uploads/${book.image}` : PLACEHOLDER

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  const handleRequest = async () => {
    setRequesting(true)
    try {
      const res = await fetch(`/api/books/request/${book._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestedBy: 'Library User' }),
      })
      const data = await res.json()
      if (res.ok) {
        showToast('success', '✅ ' + data.message)
        if (onRefresh) onRefresh()
      } else {
        showToast('error', '❌ ' + data.error)
      }
    } catch {
      showToast('error', '❌ Network error. Check server.')
    } finally {
      setRequesting(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${book.title}" from the library?`)) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/books/${book._id}`, { method: 'DELETE' })
      const data = await res.json()
      if (res.ok) {
        if (onRefresh) onRefresh()
      } else {
        showToast('error', '❌ ' + data.error)
        setDeleting(false)
      }
    } catch {
      showToast('error', '❌ Delete failed.')
      setDeleting(false)
    }
  }

  return (
    <div className="book-card">
      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}

      <div className="book-image-container">
        <img
          src={imageUrl}
          alt={`Cover of ${book.title}`}
          className="book-image"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = PLACEHOLDER
          }}
        />
        <div className="book-badge">🔖 {book.count}</div>
      </div>

      <div className="book-info">
        <h3 className="book-title" title={book.title}>
          {book.title}
        </h3>
        <p className="book-author">✍️ {book.author}</p>
        <p className="book-requests">
          Requests: <strong>{book.count}</strong>
        </p>
      </div>

      <div className="book-actions">
        <button
          className="btn btn-request"
          onClick={handleRequest}
          disabled={requesting || deleting}
          title="Request this book"
        >
          {requesting ? '⏳' : '📥 Request'}
        </button>
        <button
          className="btn btn-edit"
          onClick={() => navigate(`/edit-book/${book._id}`, { state: { book } })}
          disabled={deleting}
          title="Edit book details"
        >
          ✏️ Edit
        </button>
        <button
          className="btn btn-delete"
          onClick={handleDelete}
          disabled={deleting || requesting}
          title="Delete this book"
        >
          {deleting ? '⏳' : '🗑️ Del'}
        </button>
      </div>
    </div>
  )
}

export default BookCard
