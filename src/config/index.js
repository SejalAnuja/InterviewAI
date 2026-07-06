/**
 * InterviewAI — Config Barrel Exports
 *
 * Usage:
 *   import { APP_CONFIG, THEME_CONFIG } from '../config';
 */

export { APP_CONFIG }    from './app.config.js';
export { THEME_CONFIG }  from './theme.config.js';
export {
  CHART_DEFAULTS,
  LINE_CHART_CONFIG,
  BAR_CHART_CONFIG,
  RADAR_CHART_CONFIG,
  DOUGHNUT_CHART_CONFIG,
  getLineDatasetStyle,
  getBarDatasetStyle,
} from './chart.config.js';
export {
  PAGE_VARIANTS,
  PAGE_TRANSITION,
  CARD_VARIANTS,
  CARD_TRANSITION,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  FADE_IN,
  SLIDE_IN_LEFT,
  SLIDE_IN_RIGHT,
  SLIDE_IN_UP,
  SCALE_IN,
  BACKDROP_VARIANTS,
  BACKDROP_TRANSITION,
  SIDEBAR_VARIANTS,
  SIDEBAR_TRANSITION,
  SIDEBAR_LABEL_VARIANTS,
  HOVER_LIFT,
  HOVER_SCALE,
  DROPDOWN_VARIANTS,
  DROPDOWN_TRANSITION,
  PROGRESS_FILL,
} from './motion.config.js';
