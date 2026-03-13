import { useNavigate } from 'react-router-dom'

function ActivityFeed() {
  const navigate = useNavigate()

  const activities = [
    {
      id: 1,
      type: 'forum',
      icon: '💬',
      title: 'New discussion started',
      description: '"Best practices for React state management" in React Development',
      user: 'Sarah Chen',
      timestamp: '5 minutes ago',
      engagement: '12 replies, 24 likes'
    },
    {
      id: 2,
      type: 'wiki',
      icon: '📝',
      title: 'Wiki page updated',
      description: 'API Documentation - Added new authentication endpoints',
      user: 'Mike Johnson',
      timestamp: '12 minutes ago',
      engagement: '3 contributors'
    },
    {
      id: 3,
      type: 'robot',
      icon: '🤖',
      title: 'Robot status change',
      description: 'Production Bot #3 went online and completed 15 tasks',
      user: 'System',
      timestamp: '18 minutes ago',
      engagement: 'High priority'
    },
    {
      id: 4,
      type: 'software',
      icon: '📦',
      title: 'New software release',
      description: 'DatabaseUtils v2.1.0 - Performance improvements and bug fixes',
      user: 'Dev Team',
      timestamp: '1 hour ago',
      engagement: '45 downloads'
    },
    {
      id: 5,
      type: 'group',
      icon: '👥',
      title: 'Group activity',
      description: 'Frontend Team added 3 new members',
      user: 'Team Lead',
      timestamp: '2 hours ago',
      engagement: '18 total members'
    }
  ]

  return (
    <div className="module-container activity-feed">
      <div className="module-header">
        <div className="header-with-back">
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
          <div>
            <h1>📊 Activity Feed</h1>
            <p>Stay updated with real-time platform activity</p>
          </div>
        </div>
      </div>

      <div className="activity-controls">
        <div className="filter-tabs">
          <button className="filter-tab active">All Activity</button>
          <button className="filter-tab">Forum</button>
          <button className="filter-tab">Wiki</button>
          <button className="filter-tab">Software</button>
          <button className="filter-tab">Robots</button>
          <button className="filter-tab">Groups</button>
        </div>
        <button className="refresh-btn">🔄 Refresh</button>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-card">
            <div className="activity-header">
              <span className="activity-type-icon">{activity.icon}</span>
              <div className="activity-main">
                <h3 className="activity-title">{activity.title}</h3>
                <p className="activity-description">{activity.description}</p>
              </div>
              <div className="activity-meta">
                <span className="activity-time">{activity.timestamp}</span>
              </div>
            </div>
            <div className="activity-footer">
              <span className="activity-user">by {activity.user}</span>
              <span className="activity-engagement">{activity.engagement}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="load-more">
        <button className="btn-secondary">Load More Activities</button>
      </div>
    </div>
  )
}

export default ActivityFeed