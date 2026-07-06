/**
 * InterviewAI — Color Constants
 *
 * Semantic color mapping used by Badge, Alert, StatCard, and
 * any component that needs to map a status string to a color.
 *
 * Usage: COLORS.status.success → { bg, text, border }
 */

export const COLORS = {

  // Status color map — used by Badge and Alert atoms
  status: {
    success: {
      bg:     'var(--success-subtle)',
      text:   'var(--text-success)',
      border: 'var(--success-border)',
    },
    warning: {
      bg:     'var(--warning-subtle)',
      text:   'var(--text-warning)',
      border: 'var(--warning-border)',
    },
    danger: {
      bg:     'var(--danger-subtle)',
      text:   'var(--text-danger)',
      border: 'var(--danger-border)',
    },
    info: {
      bg:     'var(--info-subtle)',
      text:   'var(--info)',
      border: 'var(--info-border)',
    },
    accent: {
      bg:     'var(--accent-subtle)',
      text:   'var(--text-accent)',
      border: 'var(--accent-border)',
    },
  },

  // Score → color mapping for interview results
  score: {
    excellent: '#10b981',   // 85–100
    good:      '#7c3aed',   // 70–84
    average:   '#f59e0b',   // 50–69
    poor:      '#ef4444',   // 0–49
  },

  // Difficulty → color mapping
  difficulty: {
    easy:   '#10b981',
    medium: '#f59e0b',
    hard:   '#ef4444',
  },

  // Interview type → accent color
  interviewType: {
    technical:     '#7c3aed',
    hr:            '#3b82f6',
    behavioral:    '#10b981',
    coding:        '#f59e0b',
    'resume-based':'#8b5cf6',
    mixed:         '#94a3b8',
  },
};
