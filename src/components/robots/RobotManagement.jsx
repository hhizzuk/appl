function RobotManagement() {
  return (
    <div className="module-container robot-management">
      <div className="module-header">
        <h1>🤖 Robot Management</h1>
        <p>Connect, manage and control your robots</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🔌 Connect Robots</h3>
          <p>Online/offline status tracking</p>
        </div>
        <div className="feature-card">
          <h3>🔑 API Management</h3>
          <p>Key generation and rotation</p>
        </div>
        <div className="feature-card">
          <h3>👥 Permissions</h3>
          <p>User and group access control</p>
        </div>
        <div className="feature-card">
          <h3>📜 Certificates</h3>
          <p>Annual renewal system</p>
        </div>
      </div>
    </div>
  )
}

export default RobotManagement