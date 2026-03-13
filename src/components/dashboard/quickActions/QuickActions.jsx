import { useNavigate } from 'react-router-dom'

function QuickActions() {
  const navigate = useNavigate()

  const actionCategories = [
    {
      title: '💬 Forum Actions',
      actions: [
        { id: 'new-topic', title: 'Start New Discussion', description: 'Create a new forum topic', icon: '✍️', route: '/forum/new-topic' },
        { id: 'browse-categories', title: 'Browse Categories', description: 'Explore forum categories', icon: '📂', route: '/forum' },
        { id: 'my-posts', title: 'My Posts', description: 'View your forum posts', icon: '📝', route: '/forum/my-posts' },
        { id: 'trending-topics', title: 'Trending Topics', description: 'See what\'s popular', icon: '🔥', route: '/forum/trending' }
      ]
    },
    {
      title: '📚 Wiki Actions',
      actions: [
        { id: 'new-page', title: 'Create Wiki Page', description: 'Add new documentation', icon: '📄', route: '/wiki/new' },
        { id: 'edit-existing', title: 'Edit Pages', description: 'Update existing content', icon: '✏️', route: '/wiki/edit' },
        { id: 'page-history', title: 'Version History', description: 'Track changes and revisions', icon: '📋', route: '/wiki/history' },
        { id: 'wiki-search', title: 'Search Wiki', description: 'Find documentation', icon: '🔍', route: '/wiki/search' }
      ]
    },
    {
      title: '📦 Software Hub',
      actions: [
        { id: 'upload-package', title: 'Upload Package', description: 'Share your software', icon: '⬆️', route: '/software/upload' },
        { id: 'browse-software', title: 'Browse Packages', description: 'Explore available software', icon: '🗂️', route: '/software' },
        { id: 'my-packages', title: 'My Packages', description: 'Manage your uploads', icon: '📦', route: '/software/my-packages' },
        { id: 'package-stats', title: 'Download Stats', description: 'View package analytics', icon: '📊', route: '/software/analytics' }
      ]
    },
    {
      title: '🤖 Robot Management',
      actions: [
        { id: 'connect-robot', title: 'Connect New Robot', description: 'Add robot to network', icon: '🔗', route: '/robots/connect' },
        { id: 'robot-status', title: 'Monitor Status', description: 'Check robot health', icon: '📡', route: '/robots/monitor' },
        { id: 'generate-api-key', title: 'Generate API Key', description: 'Create new access token', icon: '🔑', route: '/robots/api-keys' },
        { id: 'robot-logs', title: 'View Logs', description: 'Check robot activity', icon: '📜', route: '/robots/logs' }
      ]
    },
    {
      title: '👥 Group Management',
      actions: [
        { id: 'create-group', title: 'Create Group', description: 'Start a new team', icon: '➕', route: '/groups/create' },
        { id: 'join-group', title: 'Join Group', description: 'Find groups to join', icon: '🚪', route: '/groups/join' },
        { id: 'invite-members', title: 'Invite Members', description: 'Send group invitations', icon: '📧', route: '/groups/invite' },
        { id: 'group-settings', title: 'Group Settings', description: 'Manage group preferences', icon: '⚙️', route: '/groups/settings' }
      ]
    },
    {
      title: '🛠️ System Actions',
      actions: [
        { id: 'account-settings', title: 'Account Settings', description: 'Manage your profile', icon: '👤', route: '/settings' },
        { id: 'view-notifications', title: 'Notifications', description: 'Check your alerts', icon: '🔔', route: '/notifications' },
        { id: 'search-platform', title: 'Global Search', description: 'Find anything on platform', icon: '🔍', route: '/search' },
        { id: 'help-center', title: 'Help Center', description: 'Get support and tutorials', icon: '❓', route: '/onboarding' }
      ]
    }
  ]

  const handleActionClick = (route) => {
    navigate(route)
  }

  return (
    <div className="module-container quick-actions">
      <div className="module-header">
        <div className="header-with-back">
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
          <div>
            <h1>🚀 Quick Actions</h1>
            <p>Fast access to common platform tasks</p>
          </div>
        </div>
      </div>

      <div className="actions-container">
        {actionCategories.map((category) => (
          <div key={category.title} className="action-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="actions-grid">
              {category.actions.map((action) => (
                <div
                  key={action.id}
                  className="action-card"
                  onClick={() => handleActionClick(action.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleActionClick(action.route)
                    }
                  }}
                >
                  <div className="action-icon">{action.icon}</div>
                  <div className="action-content">
                    <h4 className="action-title">{action.title}</h4>
                    <p className="action-description">{action.description}</p>
                  </div>
                  <div className="action-arrow">→</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="recently-used">
        <h3>⏰ Recently Used Actions</h3>
        <div className="recent-actions">
          <div className="recent-action-item">
            <span className="recent-icon">💬</span>
            <div className="recent-content">
              <span className="recent-title">Started discussion in React Development</span>
              <span className="recent-time">2 hours ago</span>
            </div>
          </div>
          <div className="recent-action-item">
            <span className="recent-icon">📝</span>
            <div className="recent-content">
              <span className="recent-title">Updated API Documentation wiki page</span>
              <span className="recent-time">1 day ago</span>
            </div>
          </div>
          <div className="recent-action-item">
            <span className="recent-icon">🤖</span>
            <div className="recent-content">
              <span className="recent-title">Generated API key for Production Bot</span>
              <span className="recent-time">3 days ago</span>
            </div>
          </div>
        </div>
      </div>

      <div className="action-tips">
        <h3>💡 Pro Tips</h3>
        <div className="tips-list">
          <div className="tip-item">
            <span className="tip-icon">⌨️</span>
            <span>Use keyboard shortcuts for faster navigation</span>
          </div>
          <div className="tip-item">
            <span className="tip-icon">🔖</span>
            <span>Bookmark frequently used actions</span>
          </div>
          <div className="tip-item">
            <span className="tip-icon">🔔</span>
            <span>Enable notifications for important updates</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuickActions