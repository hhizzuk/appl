import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { searchContent, getSearchSuggestions } from '../../services/searchService'

function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [selectedFilters, setSelectedFilters] = useState({ type: 'all' })
  const [isLoading, setIsLoading] = useState(false)

  // Handle URL query parameters on mount and when they change
  useEffect(() => {
    const query = searchParams.get('q')
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [searchParams])

  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsLoading(true)
    // Simulate API delay
    setTimeout(() => {
      const results = searchContent(query, selectedFilters)
      setSearchResults(results)
      setIsLoading(false)
    }, 300)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() })
      performSearch(searchQuery.trim())
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)

    // Get suggestions as user types
    if (value.length >= 2) {
      const newSuggestions = getSearchSuggestions(value)
      setSuggestions(newSuggestions)
    } else {
      setSuggestions([])
    }
  }

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...selectedFilters, [filterType]: value }
    setSelectedFilters(newFilters)

    // Re-run search with new filters if there's a query
    const currentQuery = searchParams.get('q')
    if (currentQuery) {
      const results = searchContent(currentQuery, newFilters)
      setSearchResults(results)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion)
    setSuggestions([])
    setSearchParams({ q: suggestion })
    performSearch(suggestion)
  }

  return (
    <div className="module-container search">
      <div className="module-header">
        <h1>🔍 Search</h1>
        <p>Find anything across the platform</p>
      </div>

      <div className="search-content">
        <div className="search-form-container">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Search posts, wiki pages, packages, users, robots..."
                value={searchQuery}
                onChange={handleInputChange}
                className="search-input-large"
              />
              <button type="submit" className="search-btn" disabled={isLoading}>
                {isLoading ? '⏳' : '🔍'} {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>

            {/* Search Suggestions */}
            {suggestions.length > 0 && (
              <div className="search-suggestions">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    💡 {suggestion}
                  </div>
                ))}
              </div>
            )}
          </form>

          {/* Search Filters */}
          <div className="search-filters">
            <h4>🎯 Filter by Type:</h4>
            <div className="filter-buttons">
              {['all', 'forum', 'wiki', 'software', 'users', 'robots'].map((type) => (
                <button
                  key={type}
                  className={`filter-btn ${selectedFilters.type === type ? 'active' : ''}`}
                  onClick={() => handleFilterChange('type', type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Results */}
        {isLoading && (
          <div className="loading-state">
            <div className="loading-spinner">⏳</div>
            <p>Searching across all platform content...</p>
          </div>
        )}

        {!isLoading && searchResults.length > 0 && (
          <div className="search-results">
            <div className="results-header">
              <h3>🎯 Found {searchResults.length} results for "{searchParams.get('q')}"</h3>
              <div className="results-sorting">
                <span>Sorted by relevance</span>
              </div>
            </div>

            <div className="results-list">
              {searchResults.map((result, index) => (
                <div key={result.id} className="search-result-item">
                  <div className="result-header">
                    <span className={`result-type ${result.type.toLowerCase().replace(' ', '-')}`}>
                      {result.type}
                    </span>
                    <span className="result-score">Score: {result.score}</span>
                  </div>

                  <h4 className="result-title">
                    <Link to={result.url}>{result.title}</Link>
                  </h4>

                  <p className="result-content">{result.content}</p>

                  <div className="result-meta">
                    <span className="result-author">By {result.author}</span>
                    <span className="result-category">in {result.category}</span>
                    <span className="result-timestamp">{new Date(result.timestamp).toLocaleDateString()}</span>
                  </div>

                  {result.tags && (
                    <div className="result-tags">
                      {result.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="result-tag">#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && searchParams.get('q') && searchResults.length === 0 && (
          <div className="no-results">
            <div className="no-results-icon">😔</div>
            <h3>No results found for "{searchParams.get('q')}"</h3>
            <p>Try different keywords or check your spelling</p>
            <div className="search-suggestions-empty">
              <h4>💡 Suggestions:</h4>
              <ul>
                <li>Use simpler terms (e.g., "react" instead of "react-router-dom")</li>
                <li>Check for typos in your search query</li>
                <li>Try searching for broader topics</li>
                <li>Use the filter options above to narrow your search</li>
              </ul>
            </div>
          </div>
        )}

        <div className="search-tips">
          <h3>🎯 Search Tips</h3>
          <div className="tips-grid">
            <div className="tip-item">
              <strong>🎪 General Search:</strong> Just type what you're looking for
            </div>
            <div className="tip-item">
              <strong>🏷️ Tags:</strong> Search by topic tags like "react", "docker", "robotics"
            </div>
            <div className="tip-item">
              <strong>👤 Authors:</strong> Find content by specific contributors
            </div>
            <div className="tip-item">
              <strong>📂 Categories:</strong> Browse by content type using filters above
            </div>
            <div className="tip-item">
              <strong>🔍 Exact Match:</strong> Use quotes for exact phrases: "API documentation"
            </div>
            <div className="tip-item">
              <strong>⚡ Quick Access:</strong> Use the search bar in the header from any page
            </div>
          </div>
        </div>

        {!searchParams.get('q') && (
          <div className="search-welcome">
            <h3>🌟 Discover Platform Content</h3>
            <div className="popular-searches">
              <h4>🔥 Popular Searches:</h4>
              <div className="popular-tags">
                {['React', 'TypeScript', 'Docker', 'Robotics', 'API', 'Database', 'Testing'].map((tag) => (
                  <button
                    key={tag}
                    className="popular-tag"
                    onClick={() => handleSuggestionClick(tag.toLowerCase())}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search