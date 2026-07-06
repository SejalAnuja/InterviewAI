/**
 * InterviewAI — Dashboard Dummy Data
 *
 * Shaped to match the backend MongoDB schemas from Phase 1:
 *   - Users collection (streak, weeklyGoal)
 *   - Analytics collection (scores, history, skills)
 *   - Interviews collection (recent, upcoming)
 *
 * Phase 3: DashboardContext will fetch this from
 *   dashboard.service.js → GET /api/analytics/overview
 *   Never import this file from a component directly.
 */

export const dummyUser = {
  _id:            'u_001',
  name:           'Sejal Sharma',
  email:          'sejal@kiit.ac.in',
  role:           'user',
  avatar:         null,
  college:        'KIIT University',
  degree:         'B.Tech Computer Science',
  targetRole:     'Software Engineer',
  skills:         ['React', 'Node.js', 'Python', 'DSA', 'System Design'],
  dailyStreak:    7,
  lastActiveDate: new Date().toISOString(),
  weeklyGoal:     5,
  weeklyProgress: 3,
};

export const dummyStats = {
  totalInterviews:     24,
  avgScore:            72,
  currentStreak:       7,
  interviewReadiness:  68,
  totalPracticeMinutes:360,
  improvement:         12,    // percentage improvement this month
};

export const dummyScoreHistory = [
  { date: '2025-01-01', score: 58, type: 'technical'  },
  { date: '2025-01-05', score: 63, type: 'hr'         },
  { date: '2025-01-10', score: 61, type: 'behavioral' },
  { date: '2025-01-15', score: 69, type: 'technical'  },
  { date: '2025-01-20', score: 72, type: 'coding'     },
  { date: '2025-01-25', score: 70, type: 'technical'  },
  { date: '2025-02-01', score: 75, type: 'hr'         },
  { date: '2025-02-05', score: 74, type: 'behavioral' },
  { date: '2025-02-10', score: 79, type: 'technical'  },
  { date: '2025-02-15', score: 82, type: 'coding'     },
  { date: '2025-02-20', score: 78, type: 'technical'  },
  { date: '2025-02-25', score: 85, type: 'hr'         },
];

export const dummySkillBreakdown = {
  dataStructures:  72,
  algorithms:      65,
  systemDesign:    48,
  behavioral:      80,
  communication:   75,
  codeQuality:     70,
};

export const dummyWeeklyActivity = [
  { day: 'Mon', interviews: 1 },
  { day: 'Tue', interviews: 0 },
  { day: 'Wed', interviews: 2 },
  { day: 'Thu', interviews: 1 },
  { day: 'Fri', interviews: 1 },
  { day: 'Sat', interviews: 0 },
  { day: 'Sun', interviews: 0 },
];

export const dummyRecentInterviews = [
  {
    _id:        'int_001',
    type:       'technical',
    company:    'Google',
    difficulty: 'hard',
    totalScore: 82,
    maxScore:   100,
    timeTaken:  2340,
    completedAt:'2025-02-25T10:30:00Z',
    status:     'completed',
  },
  {
    _id:        'int_002',
    type:       'hr',
    company:    'Microsoft',
    difficulty: 'medium',
    totalScore: 75,
    maxScore:   100,
    timeTaken:  1800,
    completedAt:'2025-02-22T14:15:00Z',
    status:     'completed',
  },
  {
    _id:        'int_003',
    type:       'coding',
    company:    'Amazon',
    difficulty: 'medium',
    totalScore: 68,
    maxScore:   100,
    timeTaken:  2700,
    completedAt:'2025-02-18T09:00:00Z',
    status:     'completed',
  },
  {
    _id:        'int_004',
    type:       'behavioral',
    company:    'Meta',
    difficulty: 'easy',
    totalScore: 90,
    maxScore:   100,
    timeTaken:  1500,
    completedAt:'2025-02-15T16:45:00Z',
    status:     'completed',
  },
];

export const dummyUpcomingInterview = {
  _id:       'int_upcoming_001',
  type:      'technical',
  company:   'Flipkart',
  difficulty:'medium',
  scheduledFor: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
};

export const dummyAIInsights = {
  tip:    'Your system design scores are 23% below your technical average. Practicing 2-3 system design questions this week could push your readiness score above 75.',
  weakAreas:   ['System Design', 'Dynamic Programming', 'OS Concepts'],
  strongAreas: ['Arrays', 'Communication', 'Behavioral Questions'],
  recommendedTopics: [
    { topic: 'System Design Basics',     priority: 'high',   estimatedTime: '3 hours' },
    { topic: 'Dynamic Programming',      priority: 'high',   estimatedTime: '4 hours' },
    { topic: 'OS Concepts',              priority: 'medium', estimatedTime: '2 hours' },
    { topic: 'Graph Algorithms',         priority: 'medium', estimatedTime: '2 hours' },
    { topic: 'SQL & Database Design',    priority: 'low',    estimatedTime: '1 hour'  },
  ],
};

export const dummyCalendarEvents = [
  { date: '2025-03-03', type: 'completed', count: 1 },
  { date: '2025-03-05', type: 'completed', count: 2 },
  { date: '2025-03-07', type: 'completed', count: 1 },
  { date: '2025-03-10', type: 'scheduled', count: 1 },
  { date: '2025-03-12', type: 'completed', count: 1 },
  { date: '2025-03-14', type: 'scheduled', count: 2 },
];

export const dummyQuickActions = [
  { id: 'qa_resume',   label: 'Upload Resume',   icon: 'FiUpload',      route: '/resume'          },
  { id: 'qa_start',    label: 'Start Interview',  icon: 'FiPlay',        route: '/interview/setup' },
  { id: 'qa_coding',   label: 'Practice Coding',  icon: 'FiCode',        route: '/interview/setup' },
  { id: 'qa_coach',    label: 'Career Coach',      icon: 'FiMessageCircle', route: '/career-coach'  },
  { id: 'qa_schedule', label: 'Schedule',          icon: 'FiCalendar',   route: '/interview/setup' },
  { id: 'qa_analytics',label: 'My Analytics',      icon: 'FiBarChart2',  route: '/analytics'       },
];
