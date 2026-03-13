import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

function Layout({ children, user, isDarkMode, setIsDarkMode, onSignOut }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="layout">
      <Header
        user={user}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        onSignOut={onSignOut}
      />

      {user && (
        <Sidebar
          user={user}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      )}

      <main className={`main-content ${user ? 'with-sidebar' : 'no-sidebar'} ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {children}
      </main>
    </div>
  )
}

export default Layout