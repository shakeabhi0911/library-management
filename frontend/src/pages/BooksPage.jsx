import { useState, useEffect, useCallback } from 'react'
import BookCard from '../components/BookCard'
import { Link } from 'react-router-dom'

const FILTERS = [
  { key: 'all', label: '📚 All Books' },
  { key: 'low', label: '🟢 Count < 5' },
  { key: 'medium', label: '🟡 Count 5–10' },
  { key: 'high', label: '🔴 Count > 10' },
]

const BooksPage = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    document.title = 'Books – Library Management System'
  }, [])

  const fetchBooks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const url = filter === 'all' ? '/api/books' : `/api/books?filter=${filter}`
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const data = await res.json()
      setBooks(data.books || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  return (
    <div className="books-page">
      <div className="page-header">
        <div>
          <h1>📚 Book Collection</h1>
          <p>Browse, filter, and manage all books in the library</p>
        </div>
        <Link to="/add-book" className="add-book-btn">
          ➕ Add Book
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <span className="filter-label">Filter by count:</span>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-btn${filter === f.key ? ' active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="loading-container">
          <div className="spinner" />
          <p>Loading books...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="error-box">
          <p>⚠️ {error}</p>
          <p className="error-hint">Make sure the backend server is running on port 5000.</p>
          <button onClick={fetchBooks} className="retry-btn">
            🔄 Retry
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && books.length === 0 && (
        <div className="empty-state">
          <span>📭</span>
          <h3>No books found</h3>
          <p>
            {filter !== 'all'
              ? 'No books match this filter criteria.'
              : 'The library is empty. Add some books to get started!'}
          </p>
          {filter === 'all' && (
            <Link to="/add-book" className="hero-btn-primary" style={{ marginTop: '1rem' }}>
              ➕ Add Your First Book
            </Link>
          )}
          {filter !== 'all' && (
            <button onClick={() => setFilter('all')} className="retry-btn" style={{ marginTop: '1rem' }}>
              Show All Books
            </button>
          )}
        </div>
      )}

      {/* Books Grid */}
      {!loading && !error && books.length > 0 && (
        <>
          <p className="results-count">
            Showing <strong>{books.length}</strong> book
            {books.length !== 1 ? 's' : ''}
            {filter !== 'all' && ` (filtered: ${FILTERS.find((f) => f.key === filter)?.label})`}
          </p>
          <div className="books-grid">
            {books.map((book) => (
              <BookCard key={book._id} book={book} onRefresh={fetchBooks} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default BooksPage
