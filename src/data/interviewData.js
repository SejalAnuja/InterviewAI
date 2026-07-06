/**
 * InterviewAI — Interview Dummy Data
 *
 * Matches: Interviews, Questions, Answers, Feedbacks collections.
 * Phase 3: interview.service.js → /api/interview/*
 */

export const dummyInterviewTypes = [
  { value: 'technical',    label: 'Technical',     icon: 'FiCode',        description: 'DSA, CS fundamentals, problem solving'    },
  { value: 'hr',           label: 'HR',            icon: 'FiUser',        description: 'Culture fit, motivation, career goals'    },
  { value: 'behavioral',   label: 'Behavioral',    icon: 'FiMessageSquare', description: 'STAR-format situational questions'      },
  { value: 'coding',       label: 'Coding',        icon: 'FiTerminal',    description: 'Live coding with Monaco editor'           },
  { value: 'resume-based', label: 'Resume Based',  icon: 'FiFileText',    description: 'Questions derived from your resume'      },
];

export const dummyCompanies = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple',
  'Netflix', 'Flipkart', 'Swiggy', 'Zomato', 'Razorpay',
  'Atlassian', 'Adobe', 'Salesforce', 'Uber', 'LinkedIn',
];

export const dummyQuestions = [
  {
    _id:            'q_001',
    questionText:   'Given an array of integers, find two numbers that add up to a target sum. Return their indices.',
    questionType:   'coding',
    order:           1,
    difficulty:     'medium',
    timeLimit:      120,
    expectedTopics: ['hash map', 'two pointers', 'time complexity'],
    codeTemplate:   '/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n  // Your solution here\n}',
  },
  {
    _id:          'q_002',
    questionText: 'Explain the difference between a stack and a queue. When would you use each?',
    questionType: 'technical',
    order:         2,
    difficulty:   'easy',
    timeLimit:    90,
    expectedTopics: ['stack', 'queue', 'LIFO', 'FIFO', 'use cases'],
    codeTemplate: null,
  },
  {
    _id:          'q_003',
    questionText: 'Design a URL shortening service like bit.ly. What components would you need?',
    questionType: 'technical',
    order:         3,
    difficulty:   'hard',
    timeLimit:    180,
    expectedTopics: ['system design', 'hashing', 'database', 'caching', 'scalability'],
    codeTemplate: null,
  },
  {
    _id:          'q_004',
    questionText: 'Tell me about a time you had a conflict with a team member. How did you resolve it?',
    questionType: 'behavioral',
    order:         4,
    difficulty:   'medium',
    timeLimit:    120,
    expectedTopics: ['STAR method', 'conflict resolution', 'communication', 'outcome'],
    codeTemplate: null,
  },
  {
    _id:          'q_005',
    questionText: 'What is a closure in JavaScript? Can you give an example?',
    questionType: 'technical',
    order:         5,
    difficulty:   'medium',
    timeLimit:    90,
    expectedTopics: ['closure', 'scope', 'lexical environment', 'practical example'],
    codeTemplate: null,
  },
];

export const dummyFeedback = {
  scores: {
    overall:        78,
    technical:      82,
    communication:  70,
    confidence:     65,
    grammar:        88,
    problemSolving: 75,
  },
  strengths: [
    'Correctly identified the need for a hash map',
    'Explained time complexity clearly',
    'Used a concrete example to walk through the solution',
  ],
  weaknesses: [
    'Did not discuss space complexity',
    'Did not mention edge cases (empty array, single element)',
    'Solution is O(n²) — an O(n) solution exists',
  ],
  missingPoints: [
    'Two-pointer approach for sorted arrays',
    'Handling duplicate elements in the input',
  ],
  modelAnswer: 'The optimal approach uses a hash map to store visited numbers and their indices. For each number, calculate the complement (target - current). If the complement exists in the map, return both indices. This gives O(n) time and O(n) space complexity.',
  followUpQuestions: [
    'How would your solution change if the array were sorted?',
    'What if you needed to find all pairs, not just one?',
  ],
  learningRoadmap: {
    immediateActions: [
      'Practice 5 two-pointer problems on LeetCode',
      'Review hash map time/space complexity trade-offs',
    ],
    weeklyGoals: [
      "Complete NeetCode's Arrays & Hashing section",
      'Solve 3 medium sliding window problems',
    ],
    estimatedImprovementTime: '2–3 weeks of daily practice',
  },
};

export const dummyInterviewHistory = [
  { _id: 'int_001', type: 'technical',  company: 'Google',     difficulty: 'hard',   totalScore: 82, completedAt: '2025-02-25T10:30:00Z', status: 'completed' },
  { _id: 'int_002', type: 'hr',         company: 'Microsoft',  difficulty: 'medium', totalScore: 75, completedAt: '2025-02-22T14:15:00Z', status: 'completed' },
  { _id: 'int_003', type: 'coding',     company: 'Amazon',     difficulty: 'medium', totalScore: 68, completedAt: '2025-02-18T09:00:00Z', status: 'completed' },
  { _id: 'int_004', type: 'behavioral', company: 'Meta',       difficulty: 'easy',   totalScore: 90, completedAt: '2025-02-15T16:45:00Z', status: 'completed' },
  { _id: 'int_005', type: 'technical',  company: 'Flipkart',   difficulty: 'medium', totalScore: 71, completedAt: '2025-02-10T11:00:00Z', status: 'completed' },
  { _id: 'int_006', type: 'coding',     company: 'Swiggy',     difficulty: 'hard',   totalScore: 58, completedAt: '2025-02-05T09:30:00Z', status: 'completed' },
];
