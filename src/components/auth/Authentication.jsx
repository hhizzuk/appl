import { useState } from 'react'

function Authentication({ setUser }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('') // Clear error when user types
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields')
      setLoading(false)
      return
    }

    if (isSignUp && !formData.name?.trim()) {
      setError('Please enter your full name')
      setLoading(false)
      return
    }

    // Simulate API call delay
    setTimeout(() => {
      // Mock authentication - in real app, this would call WorkOS OAuth
      const mockUser = {
        id: '1',
        name: formData.name || 'Demo User',
        email: formData.email,
        role: formData.email.includes('admin') ? 'admin' : 'member',
        avatar: null
      }
      setUser(mockUser)
      setLoading(false)
      // Navigation will happen automatically via routing in App.jsx
    }, 1000)
  }

  const handleOAuthSignIn = async (provider) => {
    setLoading(true)
    setError('')

    // In a real app, this would redirect to the OAuth provider
    // For demo purposes, we'll show a message and simulate the flow
    console.log(`Redirecting to ${provider} OAuth...`)

    // Simulate OAuth flow delay
    setTimeout(() => {
      const mockUser = {
        id: Date.now().toString(),
        name: `${provider} User`,
        email: `user@${provider.toLowerCase()}.example.com`,
        role: 'member',
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${provider}User`
      }
      setUser(mockUser)
      setLoading(false)
      // Navigation will happen automatically via routing in App.jsx
    }, 1500)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome to Platform</h1>
          <p>Sign in to access all features</p>
        </div>

        {error && (
          <div className="auth-error">
            ⚠️ {error}
          </div>
        )}

        <div className="oauth-buttons">
          <button
            className="oauth-btn google"
            onClick={() => handleOAuthSignIn('Google')}
            disabled={loading}
          >
            <span className="oauth-icon">🔴</span>
            {loading ? 'Connecting...' : 'Continue with Google'}
          </button>
          <button
            className="oauth-btn github"
            onClick={() => handleOAuthSignIn('GitHub')}
            disabled={loading}
          >
            <span className="oauth-icon">⚫</span>
            {loading ? 'Connecting...' : 'Continue with GitHub'}
          </button>
          <button
            className="oauth-btn microsoft"
            onClick={() => handleOAuthSignIn('Microsoft')}
            disabled={loading}
          >
            <span className="oauth-icon">🔵</span>
            {loading ? 'Connecting...' : 'Continue with Microsoft'}
          </button>
        </div>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignUp && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              disabled={loading}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            disabled={loading}
            required
          />
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? (isSignUp ? 'Creating Account...' : 'Signing In...') : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              className="auth-toggle"
              onClick={() => setIsSignUp(!isSignUp)}
              disabled={loading}
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        <div className="auth-demo-notice">
          <p>🧪 <strong>Demo Mode:</strong> This is a demonstration. OAuth buttons simulate real authentication flow.</p>
          <p>💡 <strong>Tip:</strong> Use any email. Include "admin" in email for admin access.</p>
        </div>

        <div className="auth-features">
          <p>✨ Features include:</p>
          <ul>
            <li>🔐 SSO with TOTP MFA</li>
            <li>💬 Community Forum</li>
            <li>📚 Collaborative Wiki</li>
            <li>📦 Software Registry</li>
            <li>🤖 Robot Management</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Authentication