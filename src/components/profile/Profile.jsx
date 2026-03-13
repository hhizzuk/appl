import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile({ user, onUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || ''
  })
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = (e) => {
    e.preventDefault()
    // In a real app, this would call an API to update the user profile
    if (onUpdateUser) {
      onUpdateUser({ ...user, ...formData })
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || ''
    })
    setIsEditing(false)
  }

  if (!user) {
    return (
      <div className="module-container profile">
        <div className="error-state">
          <h2>No user found</h2>
          <button onClick={() => navigate('/auth')} className="auth-submit">
            Sign In
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="module-container profile">
      <div className="module-header">
        <h1>👤 Profile</h1>
        <p>Manage your account information and preferences</p>
      </div>

      <div className="profile-content">
        <div className="profile-main">
          <div className="profile-avatar-section">
            <div className="profile-avatar-container">
              <img
                src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                alt={user.name}
                className="profile-avatar-large"
              />
              <div className="avatar-info">
                <h2>{user.name}</h2>
                <p className="user-role">{user.role}</p>
                <p className="user-email">{user.email}</p>
              </div>
            </div>

            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="btn-primary"
              >
                ✏️ Edit Profile
              </button>
            )}
          </div>

          <div className="profile-form-section">
            {isEditing ? (
              <form onSubmit={handleSave} className="profile-form">
                <h3>Edit Profile Information</h3>

                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, Country"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="website">Website</label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://your-website.com"
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    💾 Save Changes
                  </button>
                  <button type="button" onClick={handleCancel} className="btn-secondary">
                    ❌ Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info">
                <h3>Profile Information</h3>

                <div className="info-group">
                  <label>Bio</label>
                  <p>{formData.bio || 'No bio added yet.'}</p>
                </div>

                <div className="info-group">
                  <label>Location</label>
                  <p>{formData.location || 'Location not specified.'}</p>
                </div>

                <div className="info-group">
                  <label>Website</label>
                  <p>
                    {formData.website ? (
                      <a href={formData.website} target="_blank" rel="noopener noreferrer">
                        {formData.website}
                      </a>
                    ) : (
                      'No website added.'
                    )}
                  </p>
                </div>

                <div className="info-group">
                  <label>Member Since</label>
                  <p>March 2026</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="activity-summary">
            <h3>📊 Activity Summary</h3>
            <div className="activity-stats">
              <div className="stat-item">
                <span className="stat-number">12</span>
                <span className="stat-label">Forum Posts</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5</span>
                <span className="stat-label">Wiki Edits</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Groups Joined</span>
              </div>
            </div>
          </div>

          <div className="quick-actions">
            <h3>⚡ Quick Actions</h3>
            <button onClick={() => navigate('/settings')} className="quick-action-btn">
              ⚙️ Account Settings
            </button>
            <button onClick={() => navigate('/notifications')} className="quick-action-btn">
              🔔 Notifications
            </button>
            <button onClick={() => navigate('/groups')} className="quick-action-btn">
              👥 My Groups
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile