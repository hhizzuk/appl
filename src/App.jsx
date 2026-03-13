import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Layout Components
import Layout from './components/layout/Layout'

// Module Components
import Dashboard from './components/dashboard/Dashboard'
import ActivityFeed from './components/dashboard/activityFeed/ActivityFeed'
import PersonalStats from './components/dashboard/personalStats/PersonalStats'
import PlatformSummary from './components/dashboard/platformSummary/PlatformSummary'
import QuickActions from './components/dashboard/quickActions/QuickActions'
import Authentication from './components/auth/Authentication'
import Profile from './components/profile/Profile'
import Settings from './components/settings/Settings'
import Forum from './components/forum/Forum'
import Wiki from './components/wiki/Wiki'
import SoftwareHub from './components/software/SoftwareHub'
import RobotManagement from './components/robots/RobotManagement'
import Groups from './components/groups/Groups'
import Notifications from './components/notifications/Notifications'
import AdminPanel from './components/admin/AdminPanel'
import Onboarding from './components/onboarding/Onboarding'
import Search from './components/search/Search'

function App() {
  const [user, setUser] = useState(null) // Authentication state
  const [isDarkMode, setIsDarkMode] = useState(false)

  const handleSignOut = () => {
    setUser(null)
  }

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser)
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <Router>
        <Layout
          user={user}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          onSignOut={handleSignOut}
          onUpdateUser={handleUpdateUser}
        >
          <Routes>
            {/* Public Routes */}
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Authentication setUser={setUser} />} />
            <Route path="/onboarding" element={<Onboarding />} />

            {/* Protected Routes */}
            <Route path="/" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/auth" />} />
            <Route path="/dashboard/activity-feed" element={user ? <ActivityFeed /> : <Navigate to="/auth" />} />
            <Route path="/dashboard/stats" element={user ? <PersonalStats /> : <Navigate to="/auth" />} />
            <Route path="/dashboard/platform" element={user ? <PlatformSummary /> : <Navigate to="/auth" />} />
            <Route path="/dashboard/actions" element={user ? <QuickActions /> : <Navigate to="/auth" />} />
            <Route path="/profile" element={user ? <Profile user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/auth" />} />
            <Route path="/settings" element={user ? <Settings user={user} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} onSignOut={handleSignOut} /> : <Navigate to="/auth" />} />
            <Route path="/forum/*" element={user ? <Forum /> : <Navigate to="/auth" />} />
            <Route path="/wiki/*" element={user ? <Wiki /> : <Navigate to="/auth" />} />
            <Route path="/software/*" element={user ? <SoftwareHub /> : <Navigate to="/auth" />} />
            <Route path="/robots/*" element={user ? <RobotManagement /> : <Navigate to="/auth" />} />
            <Route path="/groups/*" element={user ? <Groups /> : <Navigate to="/auth" />} />
            <Route path="/notifications" element={user ? <Notifications /> : <Navigate to="/auth" />} />
            <Route path="/search" element={user ? <Search /> : <Navigate to="/auth" />} />

            {/* Admin Routes */}
            <Route path="/admin/*" element={user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/" />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to={user ? "/" : "/auth"} />} />
          </Routes>
        </Layout>
      </Router>
    </div>
  )
}

export default App
