function AdminPanel() {
  return (
    <div className="module-container admin-panel">
      <div className="module-header">
        <h1>🛡️ Admin Panel</h1>
        <p>Platform administration and management</p>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h3>👤 User Management</h3>
          <p>Roles, status, and permissions</p>
        </div>
        <div className="admin-card">
          <h3>📋 Audit Logging</h3>
          <p>Track system activities</p>
        </div>
        <div className="admin-card">
          <h3>🔍 Content Moderation</h3>
          <p>Review flagged content</p>
        </div>
        <div className="admin-card">
          <h3>⚙️ System Settings</h3>
          <p>Platform configuration</p>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel