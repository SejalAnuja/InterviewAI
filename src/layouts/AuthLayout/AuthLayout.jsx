/**
 * AuthLayout
 *
 * Wraps Login and Signup pages.
 * Provides a full-height two-column layout:
 *   Left (desktop): Branding illustration panel
 *   Right:          Auth card (form content)
 *
 * On mobile: single column, form only.
 *
 * Phase 2: Renders children in the right panel.
 *          Left panel contains brand messaging.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '../../constants/routes.js';
import { FADE_IN } from '../../config/motion.config.js';
import { APP_CONFIG } from '../../config/app.config.js';
import styles from './AuthLayout.module.css';

const AuthLayout = ({ children }) => {
  return (
    <div className={styles.root}>

      {/* ── Left Panel — Brand ─────────────────────────── */}
      <div className={styles.brandPanel} aria-hidden="true">
        <div className={styles.brandContent}>

          <Link to={ROUTES.LANDING} className={styles.logo}>
            <div className={styles.logoMark} />
            <span className={styles.logoText}>{APP_CONFIG.NAME}</span>
          </Link>

          <div className={styles.brandHero}>
            <h1 className={styles.brandHeading}>
              Practice smarter.<br />
              <span className={styles.brandAccent}>Get hired faster.</span>
            </h1>
            <p className={styles.brandSubtext}>
              AI-powered mock interviews, resume analysis, and
              personalised coaching — all in one platform.
            </p>
          </div>

          {/* Feature bullets */}
          <ul className={styles.featureList} aria-label="Platform features">
            {[
              '✦  AI-generated interview questions',
              '✦  Real-time feedback and scoring',
              '✦  ATS resume analysis',
              '✦  Personalised learning roadmap',
            ].map((feat) => (
              <li key={feat} className={styles.featureItem}>{feat}</li>
            ))}
          </ul>

          {/* Decorative gradient orb */}
          <div className={styles.orb} aria-hidden="true" />
        </div>
      </div>

      {/* ── Right Panel — Form ─────────────────────────── */}
      <motion.div
        className={styles.formPanel}
        {...FADE_IN}
      >
        <div className={styles.formWrapper}>
          {/* Mobile logo (only visible on small screens) */}
          <Link to={ROUTES.LANDING} className={styles.mobileLogo}>
            <div className={styles.logoMark} />
            <span className={styles.logoText}>{APP_CONFIG.NAME}</span>
          </Link>

          {children}
        </div>
      </motion.div>

    </div>
  );
};

export default AuthLayout;
