function Wiki() {
  return (
    <div className="module-container wiki">
      <div className="module-header">
        <h1>📖 Wiki</h1>
        <p>Collaborative knowledge base with hierarchical pages</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🏗️ Hierarchical Structure</h3>
          <p>Parent-child page organization</p>
        </div>
        <div className="feature-card">
          <h3>📝 Draft & Publish</h3>
          <p>Workflow for content creation</p>
        </div>
        <div className="feature-card">
          <h3>📚 Version History</h3>
          <p>Track changes and summaries</p>
        </div>
        <div className="feature-card">
          <h3>🔍 Search & Link</h3>
          <p>Find and connect content</p>
        </div>
      </div>
    </div>
  )
}

export default Wiki