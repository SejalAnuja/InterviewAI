/**
 * InterviewAI — Notification Dummy Data
 *
 * Matches: Notifications collection from Phase 1 blueprint.
 * Phase 3: notification.service.js → GET /api/notifications
 */

export const dummyNotifications = [
  {
    _id:       'notif_001',
    type:      'feedback_ready',
    title:     'Interview Feedback Ready',
    message:   'Your Google Technical interview has been evaluated. You scored 82/100.',
    link:      '/interview/result',
    isRead:    false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    metadata:  { interviewId: 'int_001', score: 82 },
  },
  {
    _id:       'notif_002',
    type:      'streak_alert',
    title:     '🔥 7-Day Streak!',
    message:   "Impressive! You've maintained a 7-day practice streak. Keep it up!",
    link:      '/dashboard',
    isRead:    false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    metadata:  { streakDays: 7 },
  },
  {
    _id:       'notif_003',
    type:      'interview_complete',
    title:     'Interview Completed',
    message:   'Your Microsoft HR interview has been submitted for AI evaluation.',
    link:      '/history',
    isRead:    false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    metadata:  { interviewId: 'int_002' },
  },
  {
    _id:       'notif_004',
    type:      'goal_achieved',
    title:     'Weekly Goal Progress',
    message:   "You've completed 3 of your 5 weekly interview goal. 2 more to go!",
    link:      '/dashboard',
    isRead:    true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    metadata:  { progress: 3, goal: 5 },
  },
  {
    _id:       'notif_005',
    type:      'system',
    title:     'Resume Analysis Complete',
    message:   'AI has analysed your resume. ATS score: 68/100. View suggestions to improve.',
    link:      '/resume',
    isRead:    true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    metadata:  { atsScore: 68 },
  },
];
