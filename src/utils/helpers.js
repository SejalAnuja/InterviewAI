/**
 * InterviewAI — General Helpers
 *
 * Miscellaneous utility functions used across the app.
 * Pure functions only — no side effects, no React imports.
 */

import { COLORS } from '../constants/colors.js';

// ── Validation helpers ────────────────────────────────────

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPassword = (password) =>
  password && password.length >= 8;

/**
 * Password strength: 0 (none) to 4 (very strong)
 * Used by the Signup page password strength indicator.
 */
export const getPasswordStrength = (password) => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8)                      score += 1;
  if (password.length >= 12)                     score += 1;
  if (/[A-Z]/.test(password))                   score += 1;
  if (/[0-9]/.test(password))                   score += 1;
  if (/[^A-Za-z0-9]/.test(password))            score += 1;
  return Math.min(score, 4);
};

export const PASSWORD_STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
export const PASSWORD_STRENGTH_COLORS = ['', 'var(--danger)', 'var(--warning)', 'var(--info)', 'var(--success)'];

// ── File validation helpers ───────────────────────────────

export const isValidPDF = (file) =>
  file?.type === 'application/pdf';

export const isValidImage = (file) =>
  ['image/jpeg', 'image/png', 'image/webp'].includes(file?.type);

export const isFileSizeValid = (file, maxMB = 5) =>
  file && file.size <= maxMB * 1024 * 1024;

// ── Color resolution helpers ──────────────────────────────

/**
 * Get status color object from COLORS.status map
 * Returns { bg, text, border } CSS variable strings
 */
export const getStatusColor = (status) =>
  COLORS.status[status] || COLORS.status.info;

/**
 * Get difficulty color hex from COLORS.difficulty
 */
export const getDifficultyColor = (difficulty) =>
  COLORS.difficulty[difficulty?.toLowerCase()] || 'var(--text-muted)';

/**
 * Get interview type color
 */
export const getInterviewTypeColor = (type) =>
  COLORS.interviewType[type] || 'var(--text-muted)';

/**
 * Get score color key and resolve to hex
 */
export const getScoreColor = (score) => {
  if (score >= 85) return COLORS.score.excellent;
  if (score >= 70) return COLORS.score.good;
  if (score >= 50) return COLORS.score.average;
  return COLORS.score.poor;
};

// ── Array helpers ─────────────────────────────────────────

/**
 * Group an array of objects by a key
 * groupBy([{type:'a',...},{type:'b',...}], 'type') → {a:[...], b:[...]}
 */
export const groupBy = (arr, key) =>
  arr.reduce((acc, item) => {
    const group = item[key];
    acc[group]  = acc[group] ? [...acc[group], item] : [item];
    return acc;
  }, {});

/**
 * Calculate percentage
 */
export const calcPercent = (value, total) =>
  total > 0 ? Math.round((value / total) * 100) : 0;

/**
 * Clamp a value between min and max
 */
export const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

// ── Token helpers (Phase 3) ───────────────────────────────

/**
 * Read access token from memory (Phase 3: from AuthContext ref).
 * Phase 2: returns dummy token string.
 */
export const getAccessToken = () =>
  'dummy_access_token'; // Phase 3: replaced by AuthContext.accessToken

// ── Misc ──────────────────────────────────────────────────

/**
 * Generate a simple unique ID (not cryptographically secure)
 * Used for generating temporary keys in Phase 2 UI state.
 */
export const generateId = () =>
  `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

/**
 * Sleep utility for async operations
 */
export const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));
