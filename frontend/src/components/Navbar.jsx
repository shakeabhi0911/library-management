import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) =>
    location.pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <span className="brand-icon">📚</span>
        <span className="brand-text">
          Library<span>MS</span>
        </span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>
          🏠 Home
        </Link>
        <Link to="/books" className={isActive('/books')}>
          📖 Books
        </Link>
        <Link to="/add-book" className={isActive('/add-book')}>
          ➕ Add Book
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
