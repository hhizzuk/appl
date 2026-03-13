function Onboarding() {
  return (
    <div className="module-container onboarding">
      <div className="module-header">
        <h1>🎓 Onboarding & Help</h1>
        <p>Learn to use the platform effectively</p>
      </div>

      <div className="onboarding-content">
        <div className="onboarding-section">
          <h3>📚 Getting Started</h3>
          <div className="onboarding-tasks">
            <div className="task-item completed">
              <span className="task-check">✅</span>
              <span>Account created</span>
            </div>
            <div className="task-item">
              <span className="task-check">⚪</span>
              <span>Complete profile</span>
            </div>
            <div className="task-item">
              <span className="task-check">⚪</span>
              <span>Join your first group</span>
            </div>
            <div className="task-item">
              <span className="task-check">⚪</span>
              <span>Create your first forum post</span>
            </div>
          </div>
        </div>

        <div className="help-resources">
          <h3>📖 Resources</h3>
          <ul>
            <li>📺 Video tutorials</li>
            <li>📝 Interactive guides</li>
            <li>💡 Tips & tricks</li>
            <li>❓ FAQ</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Onboarding