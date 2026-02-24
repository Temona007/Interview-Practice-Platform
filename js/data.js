// Demo data for MVP - simulates database
const DEMO_DATA = {
  behavioralQuestions: [
    {
      id: 1,
      category: 'Leadership',
      question: 'Tell me about a time when you had to lead a team through a difficult project. What was your approach?',
      sampleAnswer: 'Use STAR method: Situation, Task, Action, Result'
    },
    {
      id: 2,
      category: 'Conflict Resolution',
      question: 'Describe a situation where you disagreed with a colleague. How did you resolve it?',
      sampleAnswer: 'Focus on active listening and finding common ground'
    },
    {
      id: 3,
      category: 'Adaptability',
      question: 'Give an example of when you had to quickly adapt to unexpected changes.',
      sampleAnswer: 'Highlight flexibility and problem-solving under pressure'
    }
  ],
  systemDesignQuestions: [
    {
      id: 1,
      title: 'Design a URL Shortener',
      description: 'Design a system like bit.ly that shortens long URLs and redirects to the original.',
      hints: ['Consider hash functions for short codes', 'Think about scalability', 'Database schema for URL mapping']
    },
    {
      id: 2,
      title: 'Design a Chat Application',
      description: 'Design a real-time chat system supporting 1:1 and group messaging.',
      hints: ['WebSockets for real-time', 'Message queue for reliability', 'Consider offline message storage']
    },
    {
      id: 3,
      title: 'Design a Rate Limiter',
      description: 'Design a system to limit API requests per user/IP.',
      hints: ['Token bucket or sliding window', 'Distributed vs single-server', 'Redis for state']
    }
  ],
  codingProblems: [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      functionName: 'twoSum',
      description: 'Given an array of integers and a target, return indices of two numbers that add up to target.',
      starterCode: 'function twoSum(nums, target) {\n  // Your code here\n  return [];\n}',
      testCases: [
        { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
        { input: [[3, 2, 4], 6], expected: [1, 2] }
      ],
      hints: ['Use a hash map to store seen values', 'Check if (target - current) exists in map']
    },
    {
      id: 2,
      title: 'Valid Parentheses',
      difficulty: 'Easy',
      functionName: 'isValid',
      description: 'Given a string of brackets, determine if they are properly closed.',
      starterCode: 'function isValid(s) {\n  // Your code here\n  return false;\n}',
      testCases: [
        { input: ['()'], expected: true },
        { input: ['()[]{}'], expected: true },
        { input: ['(]'], expected: false }
      ],
      hints: ['Use a stack', 'Push opening brackets, pop for closing', 'Check stack empty at end']
    }
  ],
  userStats: {
    totalSessions: 12,
    avgScore: 78,
    behavioralScore: 82,
    systemDesignScore: 75,
    codingScore: 77,
    recentSessions: [
      { date: '2025-02-24', type: 'Behavioral', score: 85 },
      { date: '2025-02-23', type: 'System Design', score: 72 },
      { date: '2025-02-22', type: 'Coding', score: 80 }
    ]
  },
  adminMetrics: {
    totalUsers: 156,
    totalSessions: 892,
    avgSessionDuration: '18 min',
    popularQuestions: [
      { question: 'Tell me about a time...', attempts: 234 },
      { question: 'Design URL Shortener', attempts: 189 }
    ]
  }
};
