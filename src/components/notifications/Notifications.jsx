function Notifications() {
  return (
    <div className="module-container notifications">
      <div className="module-header">
        <h1>🔔 Notifications</h1>
        <p>Stay updated with in-app notifications</p>
      </div>

      <div className="notification-content">
        <div className="notification-settings">
          <h3>⚙️ Notification Preferences</h3>
          <p>Control what you see and how often</p>
        </div>

        <div className="notification-list">
          <h3>📬 Recent Notifications</h3>
          <div className="notification-item">
            <span className="notification-icon">💬</span>
            <div className="notification-text">
              <p><strong>New reply</strong> in "React Best Practices"</p>
              <small>2 minutes ago</small>
            </div>
          </div>
          <div className="notification-item">
            <span className="notification-icon">📝</span>
            <div className="notification-text">
              <p><strong>Wiki page updated:</strong> "API Documentation"</p>
              <small>1 hour ago</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications