// Mock database of searchable content across the platform
export const searchDatabase = {
  forum: [
    {
      id: 'forum-1',
      type: 'Forum Post',
      title: 'Best practices for React state management',
      content: 'What are the current best practices for managing state in React applications? I\'m particularly interested in Redux vs Context API vs Zustand.',
      author: 'Sarah Chen',
      category: 'React Development',
      tags: ['react', 'state-management', 'redux', 'context-api'],
      url: '/forum/react-state-management',
      timestamp: '2024-03-10T10:30:00Z',
      replies: 24,
      likes: 156
    },
    {
      id: 'forum-2',
      type: 'Forum Post',
      title: 'TypeScript migration strategy for large codebases',
      content: 'Our team is planning to migrate a large JavaScript codebase to TypeScript. Looking for strategies and tools to make this transition smooth.',
      author: 'Mike Johnson',
      category: 'TypeScript',
      tags: ['typescript', 'migration', 'javascript', 'refactoring'],
      url: '/forum/typescript-migration',
      timestamp: '2024-03-09T14:15:00Z',
      replies: 18,
      likes: 89
    },
    {
      id: 'forum-3',
      type: 'Forum Post',
      title: 'Docker deployment best practices',
      content: 'Share your Docker deployment strategies and common pitfalls to avoid when deploying containerized applications to production.',
      author: 'Alex Rivera',
      category: 'DevOps',
      tags: ['docker', 'deployment', 'containers', 'production'],
      url: '/forum/docker-deployment',
      timestamp: '2024-03-08T09:45:00Z',
      replies: 32,
      likes: 201
    },
    {
      id: 'forum-4',
      type: 'Forum Post',
      title: 'GraphQL vs REST API design decisions',
      content: 'When should you choose GraphQL over REST? Discussing the pros and cons of each approach for different use cases.',
      author: 'Lisa Wang',
      category: 'API Design',
      tags: ['graphql', 'rest', 'api-design', 'backend'],
      url: '/forum/graphql-vs-rest',
      timestamp: '2024-03-07T16:20:00Z',
      replies: 15,
      likes: 67
    },
    {
      id: 'forum-5',
      type: 'Forum Post',
      title: 'Robot automation frameworks comparison',
      content: 'Comparing different automation frameworks for industrial robots. Which ones have you used and what are your experiences?',
      author: 'David Kim',
      category: 'Robotics',
      tags: ['robotics', 'automation', 'industrial', 'frameworks'],
      url: '/forum/robot-frameworks',
      timestamp: '2024-03-06T11:30:00Z',
      replies: 41,
      likes: 128
    }
  ],
  wiki: [
    {
      id: 'wiki-1',
      type: 'Wiki Page',
      title: 'API Documentation - Authentication',
      content: 'Complete guide to authenticating with our platform API using JWT tokens, OAuth 2.0, and API keys. Includes code examples and security best practices.',
      author: 'Dev Team',
      category: 'API Documentation',
      tags: ['api', 'authentication', 'jwt', 'oauth', 'security'],
      url: '/wiki/api-authentication',
      timestamp: '2024-03-08T13:00:00Z',
      views: 2847,
      contributors: 8
    },
    {
      id: 'wiki-2',
      type: 'Wiki Page',
      title: 'Robot Configuration Guide',
      content: 'Step-by-step guide for configuring industrial robots, including network setup, calibration procedures, and safety protocols.',
      author: 'Robotics Team',
      category: 'Hardware Setup',
      tags: ['robotics', 'configuration', 'networking', 'calibration', 'safety'],
      url: '/wiki/robot-configuration',
      timestamp: '2024-03-07T08:30:00Z',
      views: 1456,
      contributors: 5
    },
    {
      id: 'wiki-3',
      type: 'Wiki Page',
      title: 'Database Schema Design Patterns',
      content: 'Common database design patterns and anti-patterns. Learn about normalization, indexing strategies, and performance optimization techniques.',
      author: 'Data Team',
      category: 'Database',
      tags: ['database', 'schema', 'design-patterns', 'performance', 'sql'],
      url: '/wiki/database-patterns',
      timestamp: '2024-03-05T15:45:00Z',
      views: 3201,
      contributors: 12
    },
    {
      id: 'wiki-4',
      type: 'Wiki Page',
      title: 'Frontend Testing Strategies',
      content: 'Comprehensive guide to testing React applications including unit tests, integration tests, and end-to-end testing with Jest, Testing Library, and Cypress.',
      author: 'QA Team',
      category: 'Testing',
      tags: ['testing', 'react', 'jest', 'cypress', 'quality-assurance'],
      url: '/wiki/frontend-testing',
      timestamp: '2024-03-04T12:20:00Z',
      views: 1823,
      contributors: 6
    }
  ],
  software: [
    {
      id: 'software-1',
      type: 'Software Package',
      title: 'DatabaseUtils v2.3.0',
      content: 'A comprehensive utility library for database operations with support for PostgreSQL, MySQL, and MongoDB. Features connection pooling, query optimization, and migration tools.',
      author: 'DB Team',
      category: 'Database Tools',
      tags: ['database', 'utilities', 'postgresql', 'mysql', 'mongodb'],
      url: '/software/database-utils',
      timestamp: '2024-03-09T10:00:00Z',
      downloads: 1247,
      stars: 89,
      version: '2.3.0'
    },
    {
      id: 'software-2',
      type: 'Software Package',
      title: 'React Component Library',
      content: 'A modern React component library with TypeScript support, built-in accessibility features, and customizable themes. Includes 50+ components.',
      author: 'Frontend Team',
      category: 'UI Components',
      tags: ['react', 'components', 'typescript', 'ui', 'accessibility'],
      url: '/software/react-components',
      timestamp: '2024-03-08T14:30:00Z',
      downloads: 3456,
      stars: 234,
      version: '1.8.2'
    },
    {
      id: 'software-3',
      type: 'Software Package',
      title: 'Robot Control SDK',
      content: 'Software development kit for controlling industrial robots with support for multiple protocols and real-time communication.',
      author: 'Robotics Team',
      category: 'Robotics SDK',
      tags: ['robotics', 'sdk', 'control', 'industrial', 'real-time'],
      url: '/software/robot-sdk',
      timestamp: '2024-03-07T16:45:00Z',
      downloads: 567,
      stars: 156,
      version: '3.1.0'
    },
    {
      id: 'software-4',
      type: 'Software Package',
      title: 'API Testing Framework',
      content: 'Automated testing framework for REST and GraphQL APIs with support for load testing, mocking, and comprehensive reporting.',
      author: 'QA Team',
      category: 'Testing Tools',
      tags: ['api', 'testing', 'rest', 'graphql', 'automation'],
      url: '/software/api-testing',
      timestamp: '2024-03-06T09:15:00Z',
      downloads: 892,
      stars: 78,
      version: '2.0.1'
    }
  ],
  users: [
    {
      id: 'user-1',
      type: 'User Profile',
      title: 'Sarah Chen',
      content: 'Senior Frontend Developer specializing in React and TypeScript. Active contributor to open source projects and community forums.',
      author: 'Sarah Chen',
      category: 'Frontend Developer',
      tags: ['react', 'typescript', 'frontend', 'open-source'],
      url: '/users/sarah-chen',
      timestamp: '2024-01-15T00:00:00Z',
      contributions: 234,
      reputation: 1890
    },
    {
      id: 'user-2',
      type: 'User Profile',
      title: 'Mike Johnson',
      content: 'Full-stack developer with expertise in Node.js, Python, and cloud architecture. DevOps enthusiast and automation expert.',
      author: 'Mike Johnson',
      category: 'Full-stack Developer',
      tags: ['nodejs', 'python', 'devops', 'cloud', 'automation'],
      url: '/users/mike-johnson',
      timestamp: '2024-02-01T00:00:00Z',
      contributions: 189,
      reputation: 1456
    },
    {
      id: 'user-3',
      type: 'User Profile',
      title: 'Alex Rivera',
      content: 'DevOps Engineer focused on container orchestration, CI/CD pipelines, and infrastructure as code. Kubernetes certified.',
      author: 'Alex Rivera',
      category: 'DevOps Engineer',
      tags: ['devops', 'kubernetes', 'docker', 'cicd', 'infrastructure'],
      url: '/users/alex-rivera',
      timestamp: '2024-01-20T00:00:00Z',
      contributions: 156,
      reputation: 1234
    },
    {
      id: 'user-4',
      type: 'User Profile',
      title: 'Lisa Wang',
      content: 'Robotics Engineer specializing in industrial automation and machine learning applications for robotics systems.',
      author: 'Lisa Wang',
      category: 'Robotics Engineer',
      tags: ['robotics', 'automation', 'machine-learning', 'industrial'],
      url: '/users/lisa-wang',
      timestamp: '2024-02-10T00:00:00Z',
      contributions: 134,
      reputation: 987
    }
  ],
  robots: [
    {
      id: 'robot-1',
      type: 'Robot System',
      title: 'Production Bot #001',
      content: 'Industrial assembly robot currently online. Specializes in precision manufacturing tasks with 99.2% uptime. Last maintenance: March 5, 2024.',
      author: 'System',
      category: 'Industrial Assembly',
      tags: ['assembly', 'manufacturing', 'precision', 'production'],
      url: '/robots/production-bot-001',
      timestamp: '2024-03-10T08:00:00Z',
      status: 'online',
      uptime: '99.2%'
    },
    {
      id: 'robot-2',
      type: 'Robot System',
      title: 'QA Testing Bot #003',
      content: 'Automated quality assurance robot for product testing. Runs 24/7 testing cycles with advanced sensor arrays for defect detection.',
      author: 'System',
      category: 'Quality Assurance',
      tags: ['testing', 'quality-assurance', 'sensors', 'automation'],
      url: '/robots/qa-bot-003',
      timestamp: '2024-03-09T12:30:00Z',
      status: 'online',
      uptime: '97.8%'
    },
    {
      id: 'robot-3',
      type: 'Robot System',
      title: 'Maintenance Bot #007',
      content: 'Automated maintenance robot for facility upkeep. Currently offline for scheduled calibration. Expected online: March 12, 2024.',
      author: 'System',
      category: 'Facility Maintenance',
      tags: ['maintenance', 'facility', 'calibration', 'upkeep'],
      url: '/robots/maintenance-bot-007',
      timestamp: '2024-03-08T06:15:00Z',
      status: 'offline',
      uptime: '95.1%'
    }
  ]
}

// Search function that searches across all content types
export function searchContent(query, filters = {}) {
  if (!query || query.trim() === '') {
    return []
  }

  const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0)
  let allContent = []

  // Collect all content based on filters
  if (!filters.type || filters.type === 'all' || filters.type.includes('forum')) {
    allContent = [...allContent, ...searchDatabase.forum]
  }
  if (!filters.type || filters.type === 'all' || filters.type.includes('wiki')) {
    allContent = [...allContent, ...searchDatabase.wiki]
  }
  if (!filters.type || filters.type === 'all' || filters.type.includes('software')) {
    allContent = [...allContent, ...searchDatabase.software]
  }
  if (!filters.type || filters.type === 'all' || filters.type.includes('users')) {
    allContent = [...allContent, ...searchDatabase.users]
  }
  if (!filters.type || filters.type === 'all' || filters.type.includes('robots')) {
    allContent = [...allContent, ...searchDatabase.robots]
  }

  // Score each item based on search relevance
  const scoredResults = allContent.map(item => {
    let score = 0
    const titleLower = item.title.toLowerCase()
    const contentLower = item.content.toLowerCase()
    const tagsLower = item.tags ? item.tags.join(' ').toLowerCase() : ''
    const categoryLower = item.category.toLowerCase()

    searchTerms.forEach(term => {
      // Title matches get highest score
      if (titleLower.includes(term)) {
        score += titleLower === term ? 100 : titleLower.startsWith(term) ? 50 : 20
      }

      // Category matches get high score
      if (categoryLower.includes(term)) {
        score += 15
      }

      // Tag matches get medium score
      if (tagsLower.includes(term)) {
        score += 10
      }

      // Content matches get lower score
      if (contentLower.includes(term)) {
        score += 5
      }
    })

    return { ...item, score }
  })

  // Filter out items with no matches and sort by score
  return scoredResults
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50) // Limit to top 50 results
}

// Get search suggestions based on partial query
export function getSearchSuggestions(partialQuery) {
  if (!partialQuery || partialQuery.length < 2) {
    return []
  }

  const query = partialQuery.toLowerCase()
  const suggestions = new Set()

  // Add title-based suggestions
  Object.values(searchDatabase).flat().forEach(item => {
    if (item.title.toLowerCase().includes(query)) {
      suggestions.add(item.title)
    }

    // Add tag-based suggestions
    if (item.tags) {
      item.tags.forEach(tag => {
        if (tag.toLowerCase().includes(query)) {
          suggestions.add(tag)
        }
      })
    }
  })

  return Array.from(suggestions).slice(0, 8) // Limit to 8 suggestions
}