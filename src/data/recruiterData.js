/**
 * InterviewAI — Recruiter Dummy Data
 *
 * Matches: Users (recruiter role), Interviews (recruiterId field)
 * Phase 3: recruiter.service.js → /api/recruiter/*
 */

export const dummyCandidates = [
  {
    _id:           'cand_001',
    name:          'Arjun Mehta',
    email:         'arjun@example.com',
    college:       'IIT Bombay',
    targetRole:    'Software Engineer',
    avgScore:       81,
    interviewCount: 3,
    lastInterview:  '2025-02-24T10:00:00Z',
    status:         'active',
    topSkills:      ['React', 'Node.js', 'DSA'],
  },
  {
    _id:           'cand_002',
    name:          'Priya Nair',
    email:         'priya@example.com',
    college:       'NIT Trichy',
    targetRole:    'Full Stack Developer',
    avgScore:       74,
    interviewCount: 2,
    lastInterview:  '2025-02-20T14:30:00Z',
    status:         'active',
    topSkills:      ['Python', 'Django', 'SQL'],
  },
  {
    _id:           'cand_003',
    name:          'Rohit Verma',
    email:         'rohit@example.com',
    college:       'BITS Pilani',
    targetRole:    'Backend Engineer',
    avgScore:       68,
    interviewCount: 1,
    lastInterview:  '2025-02-15T09:00:00Z',
    status:         'pending',
    topSkills:      ['Java', 'Spring Boot', 'Microservices'],
  },
];

export const dummyInterviewTemplates = [
  {
    _id:        'tmpl_001',
    name:       'SDE-1 Technical Round',
    type:       'technical',
    company:    'TechCorp',
    difficulty: 'medium',
    questionCount: 8,
    duration:   60,
    createdAt:  '2025-01-15T00:00:00Z',
  },
  {
    _id:        'tmpl_002',
    name:       'HR Culture Fit',
    type:       'hr',
    company:    'TechCorp',
    difficulty: 'easy',
    questionCount: 6,
    duration:   30,
    createdAt:  '2025-01-20T00:00:00Z',
  },
];
