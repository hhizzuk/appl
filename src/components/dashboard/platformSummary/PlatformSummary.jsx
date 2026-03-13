import { useNavigate } from 'react-router-dom'

function PlatformSummary() {
  const navigate = useNavigate()

  const platformStats = {
    users: { total: 2847, active: 1234, new: 89 },
    content: { forumPosts: 15420, wikiPages: 892, software: 156 },
    activity: { dailyActive: 567, weeklyActive: 1834, monthlyActive: 2421 },
    robots: { total: 45, online: 38, tasks: 12450 }
  }

  const topContributors = [
    { name: 'Sarah Chen', avatar: '👩‍💻', contributions: 234, type: 'Forum Expert' },
    { name: 'Mike Johnson', avatar: '👨‍🔬', contributions: 189, type: 'Wiki Master' },
    { name: 'Alex Rivera', avatar: '👨‍💼', contributions: 156, type: 'Code Contributor' },
    { name: 'Lisa Wang', avatar: '👩‍🚀', contributions: 134, type: 'Robot Engineer' },
    { name: 'David Kim', avatar: '👨‍🎨', contributions: 98, type: 'Community Helper' }
  ]

  const recentMilestones = [
    { id: 1, title: '🎉 Reached 15,000+ Forum Posts', date: '2 days ago', impact: 'High' },
    { id: 2, title: '📚 Wiki surpassed 800 pages', date: '1 week ago', impact: 'Medium' },
    { id: 3, title: '🤖 50th robot connected', date: '2 weeks ago', impact: 'High' },
    { id: 4, title: '👥 2,500+ registered users', date: '1 month ago', impact: 'High' },
    { id: 5, title: '📦 100+ software packages', date: '1 month ago', impact: 'Medium' }
  ]

  const systemHealth = {
    platformUptime: '99.8%',
    apiResponseTime: '145ms',
    databasePerformance: '98%',
    robotConnections: '97%'
  }

  return (
    <div className="module-container platform-summary">
      <div className="module-header">
        <div className="header-with-back">
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
          <div>
            <h1>🌟 Platform Summary</h1>
            <p>Community insights and platform health overview</p>
          </div>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-section">
          <h3>👥 User Statistics</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <div className="stat-number">{platformStats.users.total.toLocaleString()}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.users.active.toLocaleString()}</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">+{platformStats.users.new}</div>
              <div className="stat-label">New This Week</div>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h3>📊 Content Overview</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <div className="stat-number">{platformStats.content.forumPosts.toLocaleString()}</div>
              <div className="stat-label">Forum Posts</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.content.wikiPages}</div>
              <div className="stat-label">Wiki Pages</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.content.software}</div>
              <div className="stat-label">Software Packages</div>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h3>🔥 Activity Metrics</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <div className="stat-number">{platformStats.activity.dailyActive}</div>
              <div className="stat-label">Daily Active</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.activity.weeklyActive.toLocaleString()}</div>
              <div className="stat-label">Weekly Active</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.activity.monthlyActive.toLocaleString()}</div>
              <div className="stat-label">Monthly Active</div>
            </div>
          </div>
        </div>

        <div className="summary-section">
          <h3>🤖 Robot Network</h3>
          <div className="summary-stats">
            <div className="summary-stat">
              <div className="stat-number">{platformStats.robots.total}</div>
              <div className="stat-label">Total Robots</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.robots.online}</div>
              <div className="stat-label">Online Now</div>
            </div>
            <div className="summary-stat">
              <div className="stat-number">{platformStats.robots.tasks.toLocaleString()}</div>
              <div className="stat-label">Tasks Today</div>
            </div>
          </div>
        </div>
      </div>

      <div className="contributors-section">
        <h3>🏆 Top Contributors This Month</h3>
        <div className="contributors-list">
          {topContributors.map((contributor, index) => (
            <div key={contributor.name} className="contributor-card">
              <div className="contributor-rank">#{index + 1}</div>
              <div className="contributor-avatar">{contributor.avatar}</div>
              <div className="contributor-info">
                <h4>{contributor.name}</h4>
                <p>{contributor.type}</p>
                <span className="contribution-count">{contributor.contributions} contributions</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="milestones-section">
        <h3>🎯 Recent Milestones</h3>
        <div className="milestones-list">
          {recentMilestones.map((milestone) => (
            <div key={milestone.id} className="milestone-card">
              <div className="milestone-content">
                <h4>{milestone.title}</h4>
                <p>{milestone.date}</p>
              </div>
              <div className={`milestone-impact ${milestone.impact.toLowerCase()}`}>
                {milestone.impact} Impact
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="system-health">
        <h3>⚡ System Health</h3>
        <div className="health-metrics">
          <div className="health-metric">
            <div className="health-label">Platform Uptime</div>
            <div className="health-value good">{systemHealth.platformUptime}</div>
          </div>
          <div className="health-metric">
            <div className="health-label">API Response Time</div>
            <div className="health-value good">{systemHealth.apiResponseTime}</div>
          </div>
          <div className="health-metric">
            <div className="health-label">Database Performance</div>
            <div className="health-value good">{systemHealth.databasePerformance}</div>
          </div>
          <div className="health-metric">
            <div className="health-label">Robot Connections</div>
            <div className="health-value warning">{systemHealth.robotConnections}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlatformSummary