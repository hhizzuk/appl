function Forum() {
  return (
    <div className="module-container forum">
      <div className="module-header">
        <h1>💬 Forum</h1>
        <p>Community discussions with categories, topics, and replies</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>📂 Categories</h3>
          <p>Organized discussion topics</p>
        </div>
        <div className="feature-card">
          <h3>✍️ Rich Text Editor</h3>
          <p>Create detailed posts</p>
        </div>
        <div className="feature-card">
          <h3>💬 Nested Replies</h3>
          <p>Threaded conversations</p>
        </div>
        <div className="feature-card">
          <h3>😄 Reactions & Tags</h3>
          <p>Express yourself</p>
        </div>
      </div>
    </div>
  )
}

export default Forum