/**
 * InterviewAI — Route Constants
 *
 * Every application route is defined here as a constant.
 * Import ROUTES everywhere — never write '/dashboard' as a string.
 *
 * Backend mapping: These routes correspond to the frontend SPA
 * routing only. Backend REST endpoints are in apiEndpoints.js.
 */

export const ROUTES = {
  // ── Public routes (no auth required) ─────────────────────
  LANDING:          '/',
  LOGIN:            '/login',
  SIGNUP:           '/signup',
  NOT_FOUND:        '*',

  // ── Authenticated routes (JWT required) ──────────────────
  DASHBOARD:        '/dashboard',

  // Resume
  RESUME:           '/resume',

  // Interview flow
  INTERVIEW:        '/interview',
  INTERVIEW_SETUP:  '/interview/setup',
  INTERVIEW_LIVE:   '/interview/live',
  INTERVIEW_RESULT: '/interview/result',

  // Analytics & history
  ANALYTICS:        '/analytics',
  HISTORY:          '/history',

  // Career tools
  CAREER_COACH:     '/career-coach',

  // User account
  PROFILE:          '/profile',
  SETTINGS:         '/settings',
  NOTIFICATIONS:    '/notifications',

  // ── Recruiter routes (role: recruiter | admin) ────────────
  RECRUITER:              '/recruiter',
  RECRUITER_CANDIDATES:   '/recruiter/candidates',
  RECRUITER_REPORTS:      '/recruiter/reports',

  // ── Admin routes (role: admin) ────────────────────────────
  ADMIN:            '/admin',
  ADMIN_USERS:      '/admin/users',
  ADMIN_AI_USAGE:   '/admin/ai-usage',
  ADMIN_LOGS:       '/admin/logs',
};
