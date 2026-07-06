/**
 * InterviewAI — Theme Constants (JavaScript)
 *
 * These are the JavaScript equivalents of variables.css tokens.
 * Use these in places where CSS variables can't reach:
 *   - Chart.js dataset colors
 *   - Framer Motion color animations
 *   - Canvas drawing
 *
 * Keep in sync with styles/variables.css
 */

export const THEME = {
  // Backgrounds
  BG_BASE:       '#090e1a',
  BG_PRIMARY:    '#0d1424',
  BG_SECONDARY:  '#111827',
  BG_CARD:       '#151e2e',
  BG_CARD_HOVER: '#1a2438',
  BG_ELEVATED:   '#1e2a3d',

  // Accent
  ACCENT:         '#7c3aed',
  ACCENT_HOVER:   '#6d28d9',
  ACCENT_SUBTLE:  'rgba(124, 58, 237, 0.12)',
  ACCENT_GLOW:    'rgba(124, 58, 237, 0.35)',

  // Semantic
  SUCCESS:  '#10b981',
  WARNING:  '#f59e0b',
  DANGER:   '#ef4444',
  INFO:     '#3b82f6',

  // Text
  TEXT_PRIMARY:   '#f1f5f9',
  TEXT_SECONDARY: '#94a3b8',
  TEXT_MUTED:     '#475569',
  TEXT_ACCENT:    '#a78bfa',

  // Borders
  BORDER:        'rgba(255, 255, 255, 0.07)',
  BORDER_STRONG: 'rgba(255, 255, 255, 0.12)',

  // Chart palette — used for multi-series charts
  CHART_COLORS: [
    '#7c3aed',  // purple  (primary)
    '#3b82f6',  // blue
    '#10b981',  // green
    '#f59e0b',  // amber
    '#ef4444',  // red
    '#8b5cf6',  // violet
  ],

  // Transition durations (ms) — kept in sync with CSS variables
  TRANSITION_FAST:   150,
  TRANSITION_BASE:   200,
  TRANSITION_SLOW:   300,
};
