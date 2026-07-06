/**
 * InterviewAI — Application Configuration
 *
 * Central config for environment-specific values, feature flags,
 * and application-level limits.
 *
 * Phase 3: Replace hardcoded values with import.meta.env.VITE_*
 */

export const APP_CONFIG = {
  // ── Application ──────────────────────────────────────────
  NAME:        'InterviewAI',
  VERSION:     '1.0.0',
  DESCRIPTION: 'AI-Powered Mock Interview & Career Preparation Platform',

  // ── API ───────────────────────────────────────────────────
  // Phase 3: replace with import.meta.env.VITE_API_BASE_URL
  API_BASE_URL: 'http://localhost:5000',
  API_TIMEOUT:  15000, // 15 seconds

  // ── Auth ──────────────────────────────────────────────────
  ACCESS_TOKEN_KEY:  'iai_access_token',   // localStorage key (Phase 3: move to memory)
  REFRESH_TOKEN_KEY: 'iai_refresh_token',  // httpOnly cookie — managed by server

  // ── File Uploads ──────────────────────────────────────────
  MAX_RESUME_SIZE_MB:  5,
  MAX_AVATAR_SIZE_MB:  2,
  ALLOWED_RESUME_TYPES: ['application/pdf'],
  ALLOWED_IMAGE_TYPES:  ['image/jpeg', 'image/png', 'image/webp'],

  // ── Interview ─────────────────────────────────────────────
  DEFAULT_QUESTION_COUNT:  10,
  DEFAULT_TIME_PER_Q_SECS: 120,   // 2 minutes
  MAX_INTERVIEW_DURATION:  3600,  // 1 hour in seconds

  // ── Pagination ────────────────────────────────────────────
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE:     50,

  // ── AI Rate Limits (frontend display only) ────────────────
  DAILY_AI_REQUESTS_FREE: 5,
  DAILY_AI_REQUESTS_PRO:  50,

  // ── Feature Flags ─────────────────────────────────────────
  FEATURES: {
    VOICE_INTERVIEWS:    true,
    VIDEO_INTERVIEWS:    false,   // Phase 4+
    CODE_EXECUTION:      false,   // Phase 4+ (Judge0)
    RECRUITER_PORTAL:    true,
    ADMIN_PANEL:         true,
    CAREER_COACH:        true,
    LIGHT_THEME:         false,   // Phase 3+
  },

  // ── Sidebar ───────────────────────────────────────────────
  SIDEBAR_COLLAPSE_KEY: 'iai_sidebar_collapsed',
};
