/**
 * InterviewAI — Analytics Dummy Data
 *
 * Shaped to match backend Analytics collection from Phase 1.
 * Phase 3: analytics.service.js → GET /api/analytics/*
 */

export const dummyAnalyticsOverview = {
  avgOverallScore:        72,
  avgTechnicalScore:      68,
  avgCommunicationScore:  78,
  avgProblemSolvingScore: 65,
  totalInterviews:        24,
  totalPracticeMinutes:   360,
  improvementRate:        12,
  currentStreak:          7,
  longestStreak:          12,
};

export const dummyScoreTrend = {
  labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label:  'Overall Score',
      data:   [55, 61, 67, 72, 78],
    },
    {
      label:  'Technical',
      data:   [50, 58, 64, 68, 74],
    },
    {
      label:  'Communication',
      data:   [60, 65, 70, 78, 82],
    },
  ],
};

export const dummySkillRadar = {
  labels: ['Data Structures', 'Algorithms', 'System Design', 'Behavioral', 'Communication', 'Code Quality'],
  datasets: [
    {
      label: 'Current Level',
      data:  [72, 65, 48, 80, 75, 70],
    },
    {
      label: 'Target',
      data:  [85, 85, 80, 90, 85, 85],
    },
  ],
};

export const dummyInterviewTypeBreakdown = {
  labels:   ['Technical', 'HR', 'Behavioral', 'Coding', 'Resume-Based'],
  datasets: [{
    label: 'Interviews',
    data:  [10, 4, 5, 3, 2],
  }],
};

export const dummyMonthlyPerformance = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  datasets: [
    { label: 'Avg Score',  data: [68, 71, 74, 79] },
    { label: 'Interviews', data: [4,  6,  8,  6 ] },
  ],
};

export const dummyStrongSkills = [
  { skill: 'Arrays & Strings',      score: 88 },
  { skill: 'Communication',         score: 85 },
  { skill: 'Behavioral Questions',  score: 82 },
  { skill: 'React',                 score: 80 },
  { skill: 'Problem Decomposition', score: 78 },
];

export const dummyWeakSkills = [
  { skill: 'System Design',        score: 48 },
  { skill: 'Dynamic Programming',  score: 52 },
  { skill: 'OS Concepts',          score: 55 },
  { skill: 'Graph Algorithms',     score: 58 },
  { skill: 'Database Design',      score: 60 },
];

export const dummyRecommendations = [
  {
    type:     'practice',
    title:    'Focus on System Design',
    detail:   'Complete 5 system design problems this week. Start with URL shortener and rate limiter.',
    priority: 'high',
  },
  {
    type:     'resource',
    title:    'Dynamic Programming Roadmap',
    detail:   'Follow the NeetCode DP playlist — 20 problems covering all major patterns.',
    priority: 'high',
  },
  {
    type:     'interview',
    title:    'Take a Mock HR Interview',
    detail:   "It's been 8 days since your last HR interview. Regular HR practice improves confidence.",
    priority: 'medium',
  },
];
