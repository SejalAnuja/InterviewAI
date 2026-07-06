/**
 * InterviewAI — Profile Dummy Data
 *
 * Matches: Users collection (Phase 1 blueprint).
 * Phase 3: user.service.js → GET /api/user/profile
 */

export const dummyProfile = {
  _id:            'u_001',
  name:           'Sejal Sharma',
  email:          'sejal@kiit.ac.in',
  role:           'user',
  avatar:         null,
  phone:          '+91 98765 43210',
  college:        'KIIT University',
  degree:         'B.Tech Computer Science',
  targetRole:     'Software Engineer',
  experienceLevel:'fresher',
  linkedIn:       'https://linkedin.com/in/sejalsharma',
  github:         'https://github.com/sejalsharma',
  portfolio:      'https://sejalsharma.dev',
  dailyStreak:    7,
  weeklyGoal:     5,
  weeklyProgress: 3,
  isEmailVerified:true,
  createdAt:      '2025-01-10T00:00:00Z',
  lastLogin:      new Date().toISOString(),

  skills: [
    'React', 'Node.js', 'Python', 'MongoDB', 'SQL',
    'Docker', 'Git', 'REST APIs', 'DSA',
  ],

  education: [
    {
      institution:    'KIIT University',
      degree:         'B.Tech Computer Science',
      year:           '2025',
      gpa:            '8.6',
      relevantCourses:['DSA', 'DBMS', 'Operating Systems', 'CN'],
    },
    {
      institution: 'Delhi Public School',
      degree:      'Class XII (PCM)',
      year:        '2021',
      gpa:         '94.2%',
    },
  ],

  experience: [
    {
      company:    'TechStartup Pvt Ltd',
      role:       'Frontend Developer Intern',
      duration:   '3 months',
      startDate:  'Jun 2024',
      endDate:    'Aug 2024',
      description:'Built React components for the admin dashboard, improving load time by 30%.',
    },
  ],

  projects: [
    {
      name:       'E-Commerce Platform',
      description:'Full-stack app with React, Node.js, and MongoDB with Stripe payment integration.',
      tech:       ['React', 'Node.js', 'MongoDB', 'Stripe'],
      githubUrl:  'https://github.com/sejalsharma/ecommerce',
      liveUrl:    'https://myecommerce.vercel.app',
    },
    {
      name:       'Portfolio Website',
      description:'Personal portfolio built with React and Framer Motion animations.',
      tech:       ['React', 'Framer Motion', 'CSS Modules'],
      githubUrl:  'https://github.com/sejalsharma/portfolio',
      liveUrl:    'https://sejalsharma.dev',
    },
  ],

  certifications: [
    'AWS Cloud Practitioner — Amazon Web Services (2024)',
    'Meta Frontend Developer Certificate (2023)',
  ],

  achievements: [
    'Hackathon Winner — KIIT Hack 2024 (1st place out of 120 teams)',
    'Google Developer Student Club Lead — KIIT Chapter 2023–24',
    'Dean\'s List — KIIT University 2022, 2023',
  ],

  leadership: [
    'President — KIIT Coding Club (200+ members)',
    'Mentor — DSA bootcamp for 30 junior students',
  ],
};

export const dummySettings = {
  notifications: {
    emailInterviewComplete: true,
    emailStreakAlert:        false,
    emailWeeklyReport:       true,
    pushAll:                 true,
  },
  privacy: {
    profileVisible:     true,
    showScoresToPublic: false,
  },
  language:   'en',
  timezone:   'Asia/Kolkata',
};
