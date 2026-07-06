/**
 * MainLayout
 *
 * Public-facing layout for the Landing page and any
 * marketing / static pages.
 *
 * Structure: LandingNavbar → children → Footer
 * Navbar is transparent at top, gains background on scroll.
 */

import React from 'react';
import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';

const MainLayout = ({ children }) => {
  return (
    <div className={styles.root}>
      {/* Phase 2 Milestone 3: LandingNavbar replaces this shell */}
      <header className={styles.navbarShell} role="banner" />

      <main className={styles.main} id="main-content" tabIndex={-1}>
        {children || <Outlet />}
      </main>

      {/* Phase 2 Milestone 3: Footer replaces this shell */}
      <footer className={styles.footerShell} role="contentinfo" />
    </div>
  );
};

export default MainLayout;
