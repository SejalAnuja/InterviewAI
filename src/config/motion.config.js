/**
 * InterviewAI — Framer Motion Configuration
 *
 * All animation variants are defined here.
 * Import and use in components — never define animations inline.
 *
 * Rules:
 *  - Duration: 200–300ms
 *  - Allowed: fade, slide, scale, hover lift
 *  - Forbidden: bounce, rotate, flash, long delays
 */

// ── Page Transitions ─────────────────────────────────────
export const PAGE_VARIANTS = {
  initial:   { opacity: 0, y: 12 },
  animate:   { opacity: 1, y: 0 },
  exit:      { opacity: 0, y: -8 },
};

export const PAGE_TRANSITION = {
  duration: 0.25,
  ease:     [0.25, 0.46, 0.45, 0.94],
};

// ── Card Reveal ───────────────────────────────────────────
export const CARD_VARIANTS = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const CARD_TRANSITION = {
  duration: 0.25,
  ease:     'easeOut',
};

// ── Stagger Container — for lists of cards ────────────────
export const STAGGER_CONTAINER = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren:   0.05,
    },
  },
};

export const STAGGER_ITEM = {
  hidden:  { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: 'easeOut' },
  },
};

// ── Fade In ───────────────────────────────────────────────
export const FADE_IN = {
  initial:   { opacity: 0 },
  animate:   { opacity: 1 },
  transition:{ duration: 0.2 },
};

// ── Slide In (directional) ────────────────────────────────
export const SLIDE_IN_LEFT = {
  initial:   { opacity: 0, x: -20 },
  animate:   { opacity: 1, x: 0 },
  transition:{ duration: 0.25, ease: 'easeOut' },
};

export const SLIDE_IN_RIGHT = {
  initial:   { opacity: 0, x: 20 },
  animate:   { opacity: 1, x: 0 },
  transition:{ duration: 0.25, ease: 'easeOut' },
};

export const SLIDE_IN_UP = {
  initial:   { opacity: 0, y: 20 },
  animate:   { opacity: 1, y: 0 },
  transition:{ duration: 0.25, ease: 'easeOut' },
};

// ── Scale In (for modals, dropdowns) ─────────────────────
export const SCALE_IN = {
  initial:   { opacity: 0, scale: 0.95 },
  animate:   { opacity: 1, scale: 1 },
  exit:      { opacity: 0, scale: 0.95 },
  transition:{ duration: 0.2, ease: 'easeOut' },
};

// ── Modal Backdrop ────────────────────────────────────────
export const BACKDROP_VARIANTS = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
  exit:    { opacity: 0 },
};

export const BACKDROP_TRANSITION = { duration: 0.2 };

// ── Sidebar Collapse ──────────────────────────────────────
export const SIDEBAR_VARIANTS = {
  expanded:  { width: 260 },
  collapsed: { width: 72  },
};

export const SIDEBAR_TRANSITION = {
  duration: 0.25,
  ease:     [0.25, 0.46, 0.45, 0.94],
};

export const SIDEBAR_LABEL_VARIANTS = {
  expanded:  { opacity: 1, x: 0,   display: 'block' },
  collapsed: { opacity: 0, x: -10, transitionEnd: { display: 'none' } },
};

// ── Hover Lift — for cards ────────────────────────────────
export const HOVER_LIFT = {
  whileHover: { y: -3, transition: { duration: 0.2 } },
};

// ── Hover Scale — for buttons ─────────────────────────────
export const HOVER_SCALE = {
  whileHover:  { scale: 1.03, transition: { duration: 0.15 } },
  whileTap:    { scale: 0.97 },
};

// ── Notification dropdown ─────────────────────────────────
export const DROPDOWN_VARIANTS = {
  hidden:  { opacity: 0, y: -8,  scale: 0.97 },
  visible: { opacity: 1, y: 0,   scale: 1    },
  exit:    { opacity: 0, y: -8,  scale: 0.97 },
};

export const DROPDOWN_TRANSITION = {
  duration: 0.18,
  ease:     'easeOut',
};

// ── Progress bar fill ─────────────────────────────────────
export const PROGRESS_FILL = (value) => ({
  initial:   { width: 0 },
  animate:   { width: `${value}%` },
  transition:{ duration: 0.8, ease: 'easeOut', delay: 0.2 },
});
