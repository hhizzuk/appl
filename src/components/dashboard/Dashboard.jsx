import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const dashboardItems = [
    {
      id: 'activity-feed',
      title: '📊 Activity Feed',
      description: 'Recent updates from across the platform',
      route: '/dashboard/activity-feed'
    },
    {
      id: 'personal-stats',
      title: '📈 Your Stats',
      description: 'Personal progress and achievements',
      route: '/dashboard/stats'
    },
    {
      id: 'platform-summary',
      title: '🌟 Platform Summary',
      description: 'Community activity and highlights',
      route: '/dashboard/platform'
    },
    {
      id: 'quick-actions',
      title: '🚀 Quick Actions',
      description: 'Start new topics, create pages, manage robots',
      route: '/dashboard/actions'
    }
  ]

  const handleCardClick = (route) => {
    navigate(route)
  }

  return (
    <div className="module-container dashboard">
      <div className="module-header">
        <h1>Dashboard</h1>
        <p>Your activity hub and platform overview</p>
      </div>

      <div className="dashboard-grid">
        {dashboardItems.map((item) => (
          <div
            key={item.id}
            className="dashboard-card clickable"
            onClick={() => handleCardClick(item.route)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleCardClick(item.route)
              }
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="card-arrow">→</div>
          </div>
        ))}
      </div>

      <div className="dashboard-overview">
        <div className="overview-stats">
          <h2>Today's Overview</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">24</div>
              <div className="stat-label">New Forum Posts</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">12</div>
              <div className="stat-label">Wiki Updates</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">8</div>
              <div className="stat-label">Active Robots</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">156</div>
              <div className="stat-label">Active Users</div>
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-item">
            <span className="activity-icon">💬</span>
            <div className="activity-content">
              <p><strong>New discussion</strong> in React Development</p>
              <small>5 minutes ago</small>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">📝</span>
            <div className="activity-content">
              <p><strong>Wiki page updated:</strong> API Documentation</p>
              <small>12 minutes ago</small>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">🤖</span>
            <div className="activity-content">
              <p><strong>Robot connected:</strong> Production Bot #3</p>
              <small>18 minutes ago</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard