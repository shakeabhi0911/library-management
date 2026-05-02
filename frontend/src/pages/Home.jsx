import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const [stats, setStats] = useState({ totalBooks: 0, totalRequests: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'Home – Library Management System'
    fetch('/api/books')
      .then((r) => r.json())
      .then((data) => {
        if (data.stats) setStats(data.stats)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span>Library Management System</span>
          </h1>
          <p>
            A full-stack MERN application to manage your book collection. Add
            books, track requests, filter by popularity, and more — all in one
            place.
          </p>
          <div className="hero-buttons">
            <Link to="/books" className="hero-btn-primary">
              📖 View Books
            </Link>
            <Link to="/add-book" className="hero-btn-secondary">
              ➕ Add Book
            </Link>
          </div>
        </div>
        <div className="hero-illustration">📚</div>
      </section>

      {/* Stats */}
      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📖</span>
          <div>
            <h2 className="stat-value">{loading ? '—' : stats.totalBooks}</h2>
            <p className="stat-label">Total Books</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🔖</span>
          <div>
            <h2 className="stat-value">
              {loading ? '—' : stats.totalRequests}
            </h2>
            <p className="stat-label">Total Requests</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⚡</span>
          <div>
            <h2 className="stat-value">MERN</h2>
            <p className="stat-label">Tech Stack</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🗄️</span>
          <div>
            <h2 className="stat-value">MongoDB</h2>
            <p className="stat-label">Database</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">What You Can Do</h2>
        <div className="features-grid">
          {[
            {
              icon: '➕',
              title: 'Add Books',
              desc: 'Add new books with title, author, and cover image. Duplicate titles auto-increment the count.',
            },
            {
              icon: '📋',
              title: 'View Library',
              desc: 'Browse your entire book collection in a clean, responsive card layout.',
            },
            {
              icon: '🔍',
              title: 'Filter Books',
              desc: 'Filter books by request count: low (< 5), medium (5–10), or high (> 10).',
            },
            {
              icon: '📥',
              title: 'Request Books',
              desc: 'Click the Request button on any book card to register a request and update its count.',
            },
            {
              icon: '✏️',
              title: 'Edit Books',
              desc: 'Update book details and replace cover images at any time.',
            },
            {
              icon: '🗑️',
              title: 'Delete Books',
              desc: 'Remove books from the library with a single click (with confirmation).',
            },
          ].map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
