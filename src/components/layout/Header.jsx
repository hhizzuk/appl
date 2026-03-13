import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header({ user, isDarkMode, setIsDarkMode, onToggleSidebar, onSignOut }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSignOut = () => {
    setUserMenuOpen(false)
    if (onSignOut) {
      onSignOut()
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleSearchFocus = () => {
    // If user clicks the search bar but hasn't typed, just navigate to search page
    if (!searchQuery.trim()) {
      navigate('/search')
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        {user && (
          <button
            className="sidebar-toggle"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <span className="hamburger"></span>
          </button>
        )}

        <Link to="/" className="logo">
          <span className="logo-icon">🏛️</span>
          <span className="logo-text">Platform</span>
        </Link>
      </div>

      <div className="header-center">
        {user && (
          <form onSubmit={handleSearchSubmit} className="search-bar">
            <div className="search-input">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search everything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={handleSearchFocus}
                className="search-field"
              />
            </div>
          </form>
        )}
      </div>

      <div className="header-right">
        <button
          className="theme-toggle"
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>

        {user ? (
          <div className="user-menu">
            <Link to="/notifications" className="notification-bell">
              <span className="bell-icon">🔔</span>
              <span className="notification-count">3</span>
            </Link>

            <div className="user-profile" onClick={() => setUserMenuOpen(!userMenuOpen)}>
              <img
                src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                alt={user.name}
                className="user-avatar"
              />
              <span className="user-name">{user.name}</span>
              <span className="dropdown-arrow">▼</span>

              {userMenuOpen && (
                <div className="user-dropdown">
                  <Link to="/profile" className="dropdown-item">
                    👤 Profile
                  </Link>
                  <Link to="/settings" className="dropdown-item">
                    ⚙️ Settings
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item">
                      🛡️ Admin Panel
                    </Link>
                  )}
                  <hr />
                  <button className="dropdown-item" onClick={handleSignOut}>
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <Link to="/auth" className="sign-in-btn">
            Sign In
          </Link>
        )}
      </div>
    </header>
  )
}

export default Header