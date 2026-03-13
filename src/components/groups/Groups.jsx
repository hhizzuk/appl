function Groups() {
  return (
    <div className="module-container groups">
      <div className="module-header">
        <h1>👥 Groups</h1>
        <p>Team creation and membership management</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🏗️ Team Creation</h3>
          <p>Build your teams</p>
        </div>
        <div className="feature-card">
          <h3>🎭 Membership Roles</h3>
          <p>Granular permissions</p>
        </div>
        <div className="feature-card">
          <h3>🎫 Token Invitations</h3>
          <p>Secure team joining</p>
        </div>
        <div className="feature-card">
          <h3>⏰ Expiration Management</h3>
          <p>Time-limited access</p>
        </div>
      </div>
    </div>
  )
}

export default Groups