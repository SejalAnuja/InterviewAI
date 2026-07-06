/**
 * InterviewAI — Theme Configuration
 *
 * Defines the dark theme (Phase 2 only).
 * Light theme tokens are stubbed for Phase 3.
 *
 * ThemeContext reads from this config and applies
 * the appropriate CSS class to <html> or <body>.
 */

export const THEME_CONFIG = {
  default: 'dark',

  themes: {
    dark: {
      id:    'dark',
      label: 'Dark',
      class: 'theme-dark',     // Applied to <html> element
      available: true,
    },
    light: {
      id:    'light',
      label: 'Light',
      class: 'theme-light',
      available: false,        // Disabled — Phase 3+
      comingSoon: true,
    },
  },

  // localStorage key for persistence
  storageKey: 'iai_theme',
};
