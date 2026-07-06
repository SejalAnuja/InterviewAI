/**
 * InterviewAI — Dashboard Service
 *
 * Aggregates data for the Dashboard page from multiple
 * backend resources. Context calls this service — never components.
 *
 * Phase 2: Returns Promise.resolve(dummyData)
 * Phase 3: Replace with axiosClient calls to:
 *   GET /api/analytics/overview
 *   GET /api/interview (recent)
 *   GET /api/coach/suggestions
 *
 * Data flow: dashboardData.js → this service → DashboardContext → Page → Components
 */

import {
  dummyStats,
  dummyScoreHistory,
  dummySkillBreakdown,
  dummyRecentInterviews,
  dummyUpcomingInterview,
  dummyAIInsights,
  dummyCalendarEvents,
  dummyWeeklyActivity,
  dummyQuickActions,
} from '../../data/dashboardData.js';

const dashboardService = {

  /**
   * Phase 3: GET /api/analytics/overview
   */
  getStats: async () => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve(dummyStats);
  },

  /**
   * Phase 3: GET /api/analytics/history
   */
  getScoreHistory: async () => {
    return Promise.resolve(dummyScoreHistory);
  },

  /**
   * Phase 3: GET /api/analytics/skills
   */
  getSkillBreakdown: async () => {
    return Promise.resolve(dummySkillBreakdown);
  },

  /**
   * Phase 3: GET /api/interview?limit=5&status=completed
   */
  getRecentInterviews: async () => {
    return Promise.resolve(dummyRecentInterviews);
  },

  /**
   * Phase 3: GET /api/interview?status=scheduled&limit=1
   */
  getUpcomingInterview: async () => {
    return Promise.resolve(dummyUpcomingInterview);
  },

  /**
   * Phase 3: GET /api/coach/suggestions
   */
  getAIInsights: async () => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve(dummyAIInsights);
  },

  /**
   * Phase 3: Derived from Interviews collection
   */
  getCalendarEvents: async () => {
    return Promise.resolve(dummyCalendarEvents);
  },

  /**
   * Phase 3: Derived from Analytics collection
   */
  getWeeklyActivity: async () => {
    return Promise.resolve(dummyWeeklyActivity);
  },

  getQuickActions: async () => {
    return Promise.resolve(dummyQuickActions);
  },
};

export default dashboardService;
