/**
 * InterviewAI — Analytics Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/analytics/*
 */

import {
  dummyAnalyticsOverview,
  dummyScoreTrend,
  dummySkillRadar,
  dummyInterviewTypeBreakdown,
  dummyMonthlyPerformance,
  dummyStrongSkills,
  dummyWeakSkills,
  dummyRecommendations,
} from '../../data/analyticsData.js';

const analyticsService = {

  /** Phase 3: GET /api/analytics/overview */
  getOverview: async () => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve(dummyAnalyticsOverview);
  },

  /** Phase 3: GET /api/analytics/history */
  getScoreTrend: async () => {
    return Promise.resolve(dummyScoreTrend);
  },

  /** Phase 3: GET /api/analytics/skills */
  getSkillRadar: async () => {
    return Promise.resolve(dummySkillRadar);
  },

  /** Phase 3: GET /api/analytics/by-type */
  getByType: async () => {
    return Promise.resolve(dummyInterviewTypeBreakdown);
  },

  getMonthlyPerformance: async () => {
    return Promise.resolve(dummyMonthlyPerformance);
  },

  getStrengths: async () => {
    return Promise.resolve(dummyStrongSkills);
  },

  getWeaknesses: async () => {
    return Promise.resolve(dummyWeakSkills);
  },

  getRecommendations: async () => {
    return Promise.resolve(dummyRecommendations);
  },
};

export default analyticsService;
