import { Link, useLocation } from 'react-router-dom'

function Sidebar({ user, collapsed, onToggle }) {
  const location = useLocation()

  const navigationItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/forum', label: 'Forum', icon: '💬' },
    { path: '/wiki', label: 'Wiki', icon: '📖' },
    { path: '/software', label: 'Software Hub', icon: '📦' },
    { path: '/robots', label: 'Robot Management', icon: '🤖' },
    { path: '/groups', label: 'Groups', icon: '👥' },
  ]

  const adminItems = [
    { path: '/admin', label: 'Admin Panel', icon: '🛡️' },
  ]

  const isActivePath = (path) => {
    return location.pathname.startsWith(path)
  }

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <nav className="sidebar-nav">
        <div className="nav-section">
          <h3 className="nav-section-title">
            {!collapsed && 'Main'}
          </h3>
          <ul className="nav-list">
            {navigationItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${isActivePath(item.path) ? 'active' : ''}`}
                  title={collapsed ? item.label : ''}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {!collapsed && <span className="nav-label">{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {user?.role === 'admin' && (
          <div className="nav-section">
            <h3 className="nav-section-title">
              {!collapsed && 'Admin'}
            </h3>
            <ul className="nav-list">
              {adminItems.map((item) => (
                <li key={item.path} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${isActivePath(item.path) ? 'active' : ''}`}
                    title={collapsed ? item.label : ''}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    {!collapsed && <span className="nav-label">{item.label}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="nav-section nav-bottom">
          <ul className="nav-list">
            <li className="nav-item">
              <Link
                to="/onboarding"
                className={`nav-link ${isActivePath('/onboarding') ? 'active' : ''}`}
                title={collapsed ? 'Help & Onboarding' : ''}
              >
                <span className="nav-icon">🎓</span>
                {!collapsed && <span className="nav-label">Help</span>}
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <button className="sidebar-toggle-btn" onClick={onToggle}>
        <span className={`toggle-icon ${collapsed ? 'collapsed' : ''}`}>
          {collapsed ? '→' : '←'}
        </span>
      </button>
    </aside>
  )
}

export default Sidebar