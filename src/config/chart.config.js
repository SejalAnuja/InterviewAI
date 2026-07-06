/**
 * InterviewAI — Chart.js Global Configuration
 *
 * All chart default options are defined here.
 * Import specific configs into chart components.
 * Never repeat chart options per-component.
 *
 * Values reference THEME constants (JS-accessible tokens).
 */

import { THEME } from '../constants/theme.js';

// ── Shared defaults applied to ALL Chart.js instances ─────
export const CHART_DEFAULTS = {
  responsive:          true,
  maintainAspectRatio: false,
  animation: {
    duration: 800,
    easing:   'easeInOutQuart',
  },
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: {
        color:      THEME.TEXT_SECONDARY,
        font:       { family: "'Inter', sans-serif", size: 12 },
        padding:    16,
        usePointStyle: true,
        pointStyleWidth: 8,
      },
    },
    tooltip: {
      backgroundColor:  THEME.BG_ELEVATED,
      titleColor:       THEME.TEXT_PRIMARY,
      bodyColor:        THEME.TEXT_SECONDARY,
      borderColor:      THEME.BORDER_STRONG,
      borderWidth:      1,
      padding:          12,
      cornerRadius:     8,
      displayColors:    true,
      boxPadding:       4,
      titleFont:        { family: "'Inter', sans-serif", size: 13, weight: '600' },
      bodyFont:         { family: "'Inter', sans-serif", size: 12 },
    },
  },
  scales: {
    x: {
      grid:   { color: THEME.BORDER, drawBorder: false },
      ticks:  { color: THEME.TEXT_MUTED, font: { size: 11 } },
      border: { display: false },
    },
    y: {
      grid:       { color: THEME.BORDER, drawBorder: false },
      ticks:      { color: THEME.TEXT_MUTED, font: { size: 11 } },
      border:     { display: false },
      beginAtZero: true,
    },
  },
};

// ── Line Chart ────────────────────────────────────────────
export const LINE_CHART_CONFIG = {
  ...CHART_DEFAULTS,
  elements: {
    line:  { tension: 0.4, borderWidth: 2, fill: true },
    point: { radius: 3, hoverRadius: 6, borderWidth: 2 },
  },
};

// ── Bar Chart ─────────────────────────────────────────────
export const BAR_CHART_CONFIG = {
  ...CHART_DEFAULTS,
  elements: {
    bar: { borderRadius: 6, borderSkipped: false },
  },
};

// ── Radar Chart ───────────────────────────────────────────
export const RADAR_CHART_CONFIG = {
  responsive:          true,
  maintainAspectRatio: false,
  animation:           { duration: 800, easing: 'easeInOutQuart' },
  plugins: {
    legend:  { display: false },
    tooltip: CHART_DEFAULTS.plugins.tooltip,
  },
  scales: {
    r: {
      min:        0,
      max:        100,
      ticks:      { display: false, stepSize: 20 },
      grid:       { color: THEME.BORDER },
      pointLabels:{
        color:    THEME.TEXT_SECONDARY,
        font:     { size: 11, family: "'Inter', sans-serif" },
      },
      angleLines: { color: THEME.BORDER },
    },
  },
};

// ── Doughnut / Pie Chart ──────────────────────────────────
export const DOUGHNUT_CHART_CONFIG = {
  responsive:          true,
  maintainAspectRatio: false,
  animation:           { duration: 800, easing: 'easeInOutQuart' },
  cutout:              '70%',
  plugins: {
    legend:  CHART_DEFAULTS.plugins.legend,
    tooltip: CHART_DEFAULTS.plugins.tooltip,
  },
};

// ── Default dataset styling helper ────────────────────────
export const getLineDatasetStyle = (color = THEME.ACCENT) => ({
  borderColor:            color,
  backgroundColor:        `${color}20`,
  pointBackgroundColor:   color,
  pointBorderColor:       THEME.BG_CARD,
  fill:                   true,
});

export const getBarDatasetStyle = (color = THEME.ACCENT) => ({
  backgroundColor: `${color}cc`,
  hoverBackgroundColor: color,
  borderColor:     'transparent',
});
