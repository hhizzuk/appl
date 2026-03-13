import { useNavigate } from 'react-router-dom'

function PersonalStats() {
  const navigate = useNavigate()

  const stats = {
    forum: {
      posts: 147,
      replies: 89,
      likes: 342,
      bestAnswers: 23
    },
    wiki: {
      pagesCreated: 12,
      edits: 45,
      views: 1847,
      contributors: 8
    },
    software: {
      uploads: 5,
      downloads: 234,
      stars: 67,
      forks: 12
    },
    robots: {
      managed: 3,
      uptime: '99.2%',
      tasks: 1245,
      errors: 2
    }
  }

  const achievements = [
    { id: 1, name: 'Forum Contributor', description: 'Made 100+ forum posts', icon: '🏆', earned: true },
    { id: 2, name: 'Wiki Editor', description: 'Created 10+ wiki pages', icon: '✍️', earned: true },
    { id: 3, name: 'Community Helper', description: 'Received 250+ likes', icon: '❤️', earned: true },
    { id: 4, name: 'Robot Master', description: 'Manage 5+ robots', icon: '🤖', earned: false, progress: '3/5' },
    { id: 5, name: 'Software Publisher', description: 'Published 10+ packages', icon: '📦', earned: false, progress: '5/10' },
    { id: 6, name: 'Expert Contributor', description: 'Earn 50+ best answers', icon: '⭐', earned: false, progress: '23/50' }
  ]

  const activityChart = [
    { month: 'Jan', forum: 12, wiki: 5, software: 2, robots: 8 },
    { month: 'Feb', forum: 15, wiki: 7, software: 1, robots: 12 },
    { month: 'Mar', forum: 18, wiki: 9, software: 2, robots: 15 },
    { month: 'Apr', forum: 22, wiki: 12, software: 0, robots: 18 },
    { month: 'May', forum: 25, wiki: 8, software: 0, robots: 22 },
    { month: 'Jun', forum: 28, wiki: 4, software: 0, robots: 25 }
  ]

  return (
    <div className="module-container personal-stats">
      <div className="module-header">
        <div className="header-with-back">
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
          <div>
            <h1>📈 Your Statistics</h1>
            <p>Track your contributions and achievements</p>
          </div>
        </div>
      </div>

      <div className="stats-overview">
        <div className="stats-category">
          <h3>💬 Forum Activity</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.forum.posts}</div>
              <div className="stat-label">Posts Created</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.forum.replies}</div>
              <div className="stat-label">Replies</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.forum.likes}</div>
              <div className="stat-label">Likes Received</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.forum.bestAnswers}</div>
              <div className="stat-label">Best Answers</div>
            </div>
          </div>
        </div>

        <div className="stats-category">
          <h3>📚 Wiki Contributions</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.wiki.pagesCreated}</div>
              <div className="stat-label">Pages Created</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.wiki.edits}</div>
              <div className="stat-label">Total Edits</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.wiki.views}</div>
              <div className="stat-label">Page Views</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.wiki.contributors}</div>
              <div className="stat-label">Collaborators</div>
            </div>
          </div>
        </div>

        <div className="stats-category">
          <h3>📦 Software Hub</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.software.uploads}</div>
              <div className="stat-label">Packages</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.software.downloads}</div>
              <div className="stat-label">Downloads</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.software.stars}</div>
              <div className="stat-label">Stars</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.software.forks}</div>
              <div className="stat-label">Forks</div>
            </div>
          </div>
        </div>

        <div className="stats-category">
          <h3>🤖 Robot Management</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.robots.managed}</div>
              <div className="stat-label">Robots Managed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.robots.uptime}</div>
              <div className="stat-label">Average Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.robots.tasks}</div>
              <div className="stat-label">Tasks Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.robots.errors}</div>
              <div className="stat-label">Recent Errors</div>
            </div>
          </div>
        </div>
      </div>

      <div className="achievements-section">
        <h3>🏅 Achievements</h3>
        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <div key={achievement.id} className={`achievement-card ${achievement.earned ? 'earned' : 'locked'}`}>
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <h4>{achievement.name}</h4>
                <p>{achievement.description}</p>
                {!achievement.earned && achievement.progress && (
                  <div className="achievement-progress">
                    <span>Progress: {achievement.progress}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="activity-chart">
        <h3>📊 Monthly Activity Trends</h3>
        <div className="chart-container">
          <div className="chart-legend">
            <div className="legend-item"><span className="legend-color forum"></span>Forum</div>
            <div className="legend-item"><span className="legend-color wiki"></span>Wiki</div>
            <div className="legend-item"><span className="legend-color software"></span>Software</div>
            <div className="legend-item"><span className="legend-color robots"></span>Robots</div>
          </div>
          <div className="chart-bars">
            {activityChart.map((month) => (
              <div key={month.month} className="chart-month">
                <div className="chart-stack">
                  <div className="chart-bar forum" style={{height: `${month.forum * 3}px`}}></div>
                  <div className="chart-bar wiki" style={{height: `${month.wiki * 3}px`}}></div>
                  <div className="chart-bar software" style={{height: `${month.software * 3}px`}}></div>
                  <div className="chart-bar robots" style={{height: `${month.robots * 3}px`}}></div>
                </div>
                <div className="chart-label">{month.month}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalStats