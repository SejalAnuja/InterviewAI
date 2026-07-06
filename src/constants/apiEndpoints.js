/**
 * InterviewAI — API Endpoint Constants
 *
 * Every backend REST endpoint is defined here.
 * Services import from this file — never hardcode URLs.
 *
 * Backend mapping: mirrors routes defined in backend/src/routes/*.js
 * Phase 3: services will replace Promise.resolve() with
 *           axiosClient.get(ENDPOINTS.AUTH.LOGIN) etc.
 */

const BASE = '/api';

export const ENDPOINTS = {

  // ── Auth (/api/auth) ──────────────────────────────────────
  AUTH: {
    REGISTER:        `${BASE}/auth/register`,
    LOGIN:           `${BASE}/auth/login`,
    LOGOUT:          `${BASE}/auth/logout`,
    REFRESH:         `${BASE}/auth/refresh`,
    FORGOT_PASSWORD: `${BASE}/auth/forgot-password`,
    RESET_PASSWORD:  `${BASE}/auth/reset-password`,
  },

  // ── User (/api/user) ──────────────────────────────────────
  USER: {
    PROFILE:    `${BASE}/user/profile`,
    UPDATE:     `${BASE}/user/profile`,
    PASSWORD:   `${BASE}/user/password`,
    AVATAR:     `${BASE}/user/avatar`,
    DELETE:     `${BASE}/user/account`,
  },

  // ── Resume (/api/resume) ──────────────────────────────────
  RESUME: {
    UPLOAD:        `${BASE}/resume/upload`,
    LIST:          `${BASE}/resume`,
    GET:           (id) => `${BASE}/resume/${id}`,
    DELETE:        (id) => `${BASE}/resume/${id}`,
    ANALYZE:       (id) => `${BASE}/resume/${id}/analyze`,
    GET_ANALYSIS:  (id) => `${BASE}/resume/${id}/analysis`,
  },

  // ── Interview (/api/interview) ────────────────────────────
  INTERVIEW: {
    CREATE:   `${BASE}/interview/create`,
    LIST:     `${BASE}/interview`,
    GET:      (id) => `${BASE}/interview/${id}`,
    ANSWER:   (id) => `${BASE}/interview/${id}/answer`,
    SUBMIT:   (id) => `${BASE}/interview/${id}/submit`,
    RESULTS:  (id) => `${BASE}/interview/${id}/results`,
    DELETE:   (id) => `${BASE}/interview/${id}`,
  },

  // ── Analytics (/api/analytics) ───────────────────────────
  ANALYTICS: {
    OVERVIEW: `${BASE}/analytics/overview`,
    HISTORY:  `${BASE}/analytics/history`,
    SKILLS:   `${BASE}/analytics/skills`,
    BY_TYPE:  `${BASE}/analytics/by-type`,
  },

  // ── Coach (/api/coach) ────────────────────────────────────
  COACH: {
    CHAT:        `${BASE}/coach/chat`,
    SUGGESTIONS: `${BASE}/coach/suggestions`,
  },

  // ── Notifications (/api/notifications) ───────────────────
  NOTIFICATIONS: {
    LIST:         `${BASE}/notifications`,
    UNREAD_COUNT: `${BASE}/notifications/unread-count`,
    MARK_READ:    (id) => `${BASE}/notifications/${id}/read`,
    MARK_ALL:     `${BASE}/notifications/read-all`,
    DELETE:       (id) => `${BASE}/notifications/${id}`,
  },

  // ── Recruiter (/api/recruiter) ────────────────────────────
  RECRUITER: {
    CANDIDATES:        `${BASE}/recruiter/candidates`,
    INVITE:            `${BASE}/recruiter/invite`,
    CANDIDATE_RESULTS: (userId) => `${BASE}/recruiter/candidates/${userId}/results`,
    CANDIDATE_REPORT:  (userId) => `${BASE}/recruiter/candidates/${userId}/report`,
    TEMPLATES:         `${BASE}/recruiter/templates`,
    CREATE_TEMPLATE:   `${BASE}/recruiter/templates`,
  },

  // ── Admin (/api/admin) ────────────────────────────────────
  ADMIN: {
    USERS:        `${BASE}/admin/users`,
    USER:         (id) => `${BASE}/admin/users/${id}`,
    BAN_USER:     (id) => `${BASE}/admin/users/${id}/ban`,
    DELETE_USER:  (id) => `${BASE}/admin/users/${id}`,
    STATS:        `${BASE}/admin/stats`,
    LOGS:         `${BASE}/admin/logs`,
    AI_USAGE:     `${BASE}/admin/ai-usage`,
    AI_USAGE_USER:(id) => `${BASE}/admin/ai-usage/user/${id}`,
    SESSIONS:     `${BASE}/admin/sessions`,
    ACTIVITY:     `${BASE}/admin/activity-logs`,
  },
};
