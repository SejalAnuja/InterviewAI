/**
 * InterviewAI — Formatters
 *
 * Pure utility functions for formatting data for display.
 * No side effects, no imports — these are pure transforms.
 *
 * Used by: StatCard, InterviewCard, FeedbackCard, HistoryTable,
 *          ResumePreview, AnalyticsPage, and anywhere else
 *          raw data needs to be human-readable.
 */

// ── Date formatters ───────────────────────────────────────

/**
 * Format ISO date string to "Feb 25, 2025"
 */
export const formatDate = (isoString) => {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleDateString('en-US', {
    year:  'numeric',
    month: 'short',
    day:   'numeric',
  });
};

/**
 * Format ISO date string to "Feb 25, 2025 at 10:30 AM"
 */
export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleDateString('en-US', {
    year:   'numeric',
    month:  'short',
    day:    'numeric',
    hour:   '2-digit',
    minute: '2-digit',
  });
};

/**
 * Relative time: "2 hours ago", "3 days ago", "just now"
 */
export const formatRelativeTime = (isoString) => {
  if (!isoString) return '—';
  const diff   = Date.now() - new Date(isoString).getTime();
  const secs   = Math.floor(diff / 1000);
  const mins   = Math.floor(secs  / 60);
  const hours  = Math.floor(mins  / 60);
  const days   = Math.floor(hours / 24);
  const weeks  = Math.floor(days  / 7);
  const months = Math.floor(days  / 30);

  if (secs   <  60) return 'just now';
  if (mins   <  60) return `${mins} min${mins !== 1 ? 's' : ''} ago`;
  if (hours  <  24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  if (days   <   7) return `${days} day${days !== 1 ? 's' : ''} ago`;
  if (weeks  <   5) return `${weeks} week${weeks !== 1 ? 's' : ''} ago`;
  return `${months} month${months !== 1 ? 's' : ''} ago`;
};

// ── Score formatters ──────────────────────────────────────

/**
 * Format score as "82 / 100"
 */
export const formatScore = (score, max = 100) =>
  `${score ?? 0} / ${max}`;

/**
 * Format score as percentage string "82%"
 */
export const formatScorePercent = (score, max = 100) =>
  `${Math.round(((score ?? 0) / max) * 100)}%`;

/**
 * Get score label from numeric value
 * 85+ → 'Excellent', 70+ → 'Good', 50+ → 'Average', <50 → 'Needs Work'
 */
export const getScoreLabel = (score) => {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Average';
  return 'Needs Work';
};

/**
 * Get score color key from numeric value (maps to COLORS.score)
 */
export const getScoreColorKey = (score) => {
  if (score >= 85) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 50) return 'average';
  return 'poor';
};

// ── Duration formatters ───────────────────────────────────

/**
 * Format seconds to "12m 30s"
 */
export const formatDuration = (seconds) => {
  if (!seconds && seconds !== 0) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  if (s === 0) return `${m}m`;
  return `${m}m ${s}s`;
};

/**
 * Format seconds to "MM:SS" for timer display
 */
export const formatTimerDisplay = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

// ── File size formatters ──────────────────────────────────

/**
 * Format bytes to human-readable "245 KB", "2.1 MB"
 */
export const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  const k    = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i    = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

// ── String formatters ─────────────────────────────────────

/**
 * Capitalise first letter: "technical" → "Technical"
 */
export const capitalise = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

/**
 * Truncate with ellipsis: "A very long string..." (max 50 chars)
 */
export const truncate = (str, max = 50) =>
  str && str.length > max ? `${str.slice(0, max)}…` : str;

/**
 * Interview type display label
 */
export const formatInterviewType = (type) => {
  const map = {
    'technical':    'Technical',
    'hr':           'HR',
    'behavioral':   'Behavioral',
    'coding':       'Coding',
    'resume-based': 'Resume Based',
    'mixed':        'Mixed',
  };
  return map[type] || capitalise(type);
};

/**
 * Format number with comma separators: 1248 → "1,248"
 */
export const formatNumber = (num) =>
  num != null ? num.toLocaleString('en-US') : '0';
