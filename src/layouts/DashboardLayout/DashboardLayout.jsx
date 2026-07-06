/**
 * DashboardLayout
 *
 * The primary layout for all authenticated user pages.
 * Structure:
 *   ┌──────────┬─────────────────────┐
 *   │         │     Navbar           │
 *   │ Sidebar │─────────────────────│
 *   │         │     Content          │
 *   │         │     (children)       │
 *   └──────────┴─────────────────────┘
 *
 * Sidebar width collapses to 72px; Navbar is sticky.
 * Sidebar collapse state persists via useLocalStorage.
 *
 * Phase 2: Sidebar and Navbar are placeholder shells.
 *          They will be filled with real components in Milestone 2.
 */

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import useLocalStorage from '../../hooks/useLocalStorage.js';
import { APP_CONFIG } from '../../config/app.config.js';
import styles from './DashboardLayout.module.css';

// Placeholder shells — replaced in Milestone 2
const SidebarShell  = ({ collapsed }) => (
  <aside
    className={styles.sidebar}
    style={{ width: collapsed ? 72 : 260 }}
    aria-label="Main navigation"
  >
    <div className={styles.sidebarInner}>
      <div className={styles.logoArea}>
        <div className={styles.logoMark} />
        {!collapsed && <span className={styles.logoText}>{APP_CONFIG.NAME}</span>}
      </div>
    </div>
  </aside>
);

const NavbarShell = ({ onMenuClick }) => (
  <header className={styles.navbar} role="banner">
    <button
      className={styles.menuBtn}
      onClick={onMenuClick}
      aria-label="Toggle sidebar"
    >
      ☰
    </button>
  </header>
);

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useLocalStorage(
    APP_CONFIG.SIDEBAR_COLLAPSE_KEY,
    false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar  = () => setCollapsed((c) => !c);
  const toggleMobile   = () => setMobileOpen((o) => !o);

  return (
    <div className={styles.root}>

      {/* ── Sidebar ─────────────────────────────────────── */}
      <SidebarShell collapsed={collapsed} />

      {/* ── Mobile overlay ──────────────────────────────── */}
      {mobileOpen && (
        <div
          className={styles.mobileOverlay}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Main area ──────────────────────────────────── */}
      <div
        className={styles.main}
        style={{
          marginLeft: collapsed ? 72 : 260,
        }}
      >
        <NavbarShell onMenuClick={toggleMobile} />

        <motion.main
          className={styles.content}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          id="main-content"
          tabIndex={-1}
        >
          {children ?? <Outlet />}
        </motion.main>
      </div>

    </div>
  );
};

export default DashboardLayout;
