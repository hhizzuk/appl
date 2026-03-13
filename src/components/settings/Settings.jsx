import { useState } from 'react'

function Settings({ user, isDarkMode, setIsDarkMode, onSignOut }) {
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    forumUpdates: true,
    wikiChanges: true,
    robotAlerts: true,
    weeklyDigest: false
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showActivity: true,
    allowMessages: true
  })

  const [account, setAccount] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [activeTab, setActiveTab] = useState('appearance')

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handlePasswordChange = (e) => {
    setAccount(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (account.newPassword !== account.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    if (account.newPassword.length < 8) {
      alert('Password must be at least 8 characters long!')
      return
    }
    // In a real app, this would call an API
    alert('Password updated successfully!')
    setAccount({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // In a real app, this would call an API
      alert('Account deletion requested. You will receive an email confirmation.')
    }
  }

  const tabs = [
    { id: 'appearance', label: '🎨 Appearance', icon: '🎨' },
    { id: 'notifications', label: '🔔 Notifications', icon: '🔔' },
    { id: 'privacy', label: '🔒 Privacy', icon: '🔒' },
    { id: 'security', label: '🛡️ Security', icon: '🛡️ ' },
    { id: 'account', label: '👤 Account', icon: '👤' }
  ]

  return (
    <div className="module-container settings">
      <div className="module-header">
        <h1>⚙️ Settings</h1>
        <p>Customize your experience and manage your account</p>
      </div>

      <div className="settings-container">
        <div className="settings-sidebar">
          <nav className="settings-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="settings-content">
          {activeTab === 'appearance' && (
            <div className="settings-section">
              <h2>🎨 Appearance</h2>
              <p>Customize the look and feel of your interface.</p>

              <div className="setting-group">
                <h3>Theme</h3>
                <div className="theme-selector">
                  <button
                    onClick={() => setIsDarkMode(false)}
                    className={`theme-option ${!isDarkMode ? 'active' : ''}`}
                  >
                    ☀️ Light Mode
                  </button>
                  <button
                    onClick={() => setIsDarkMode(true)}
                    className={`theme-option ${isDarkMode ? 'active' : ''}`}
                  >
                    🌙 Dark Mode
                  </button>
                </div>
              </div>

              <div className="setting-group">
                <h3>Language</h3>
                <select className="settings-select">
                  <option value="en">🇺🇸 English</option>
                  <option value="zh">🇨🇳 中文 (Chinese)</option>
                </select>
              </div>

              <div className="setting-group">
                <h3>Sidebar Behavior</h3>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  <span>Remember sidebar state</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>🔔 Notifications</h2>
              <p>Choose what notifications you want to receive.</p>

              <div className="setting-group">
                <h3>Email Notifications</h3>
                {Object.entries(notifications).map(([key, value]) => (
                  <label key={key} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => handleNotificationChange(key)}
                    />
                    <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="settings-section">
              <h2>🔒 Privacy</h2>
              <p>Control who can see your information and activity.</p>

              <div className="setting-group">
                <h3>Profile Visibility</h3>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="profileVisibility"
                      value="public"
                      checked={privacy.profileVisibility === 'public'}
                      onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                    />
                    <span>🌍 Public - Anyone can view your profile</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="profileVisibility"
                      value="members"
                      checked={privacy.profileVisibility === 'members'}
                      onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                    />
                    <span>👥 Members Only - Only platform members can view</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="profileVisibility"
                      value="private"
                      checked={privacy.profileVisibility === 'private'}
                      onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                    />
                    <span>🔒 Private - Only you can view your profile</span>
                  </label>
                </div>
              </div>

              <div className="setting-group">
                <h3>Information Sharing</h3>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={privacy.showEmail}
                    onChange={() => handlePrivacyChange('showEmail', !privacy.showEmail)}
                  />
                  <span>Show email address on profile</span>
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={privacy.showActivity}
                    onChange={() => handlePrivacyChange('showActivity', !privacy.showActivity)}
                  />
                  <span>Show activity history</span>
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={privacy.allowMessages}
                    onChange={() => handlePrivacyChange('allowMessages', !privacy.allowMessages)}
                  />
                  <span>Allow direct messages</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>🛡️ Security</h2>
              <p>Manage your account security and authentication.</p>

              <div className="setting-group">
                <h3>Change Password</h3>
                <form onSubmit={handlePasswordSubmit} className="password-form">
                  <div className="form-group">
                    <label htmlFor="currentPassword">Current Password</label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={account.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="newPassword">New Password</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={account.newPassword}
                      onChange={handlePasswordChange}
                      minLength="8"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={account.confirmPassword}
                      onChange={handlePasswordChange}
                      minLength="8"
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary">
                    🔑 Update Password
                  </button>
                </form>
              </div>

              <div className="setting-group">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account.</p>
                <button className="btn-secondary">
                  📱 Enable 2FA
                </button>
              </div>

              <div className="setting-group">
                <h3>Active Sessions</h3>
                <p>Monitor and manage your active login sessions.</p>
                <button className="btn-secondary">
                  👁️ View Active Sessions
                </button>
              </div>
            </div>
          )}

          {activeTab === 'account' && (
            <div className="settings-section">
              <h2>👤 Account</h2>
              <p>Manage your account settings and data.</p>

              <div className="setting-group">
                <h3>Account Information</h3>
                <div className="account-info">
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Role:</strong> {user?.role}</p>
                  <p><strong>Member Since:</strong> March 2026</p>
                </div>
              </div>

              <div className="setting-group">
                <h3>Data & Privacy</h3>
                <button className="btn-secondary">
                  📄 Download My Data
                </button>
                <p className="help-text">
                  Download a copy of your data in compliance with GDPR.
                </p>
              </div>

              <div className="setting-group danger-zone">
                <h3>⚠️ Danger Zone</h3>
                <div className="danger-actions">
                  <button onClick={onSignOut} className="btn-warning">
                    🚪 Sign Out
                  </button>
                  <button onClick={handleDeleteAccount} className="btn-danger">
                    🗑️ Delete Account
                  </button>
                </div>
                <p className="help-text">
                  Account deletion is permanent and cannot be undone.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings