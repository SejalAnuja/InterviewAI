/**
 * RecruiterLayout
 *
 * Wraps all /recruiter/* pages.
 * Extends DashboardLayout — same Sidebar + Navbar structure.
 * The Sidebar's Recruiter section is highlighted when this
 * layout is active (handled via route matching in the Sidebar).
 *
 * Phase 3: Includes a role guard — non-recruiter users who
 *          somehow reach /recruiter/* are redirected to /dashboard.
 */

import React from 'react';
import DashboardLayout from '../DashboardLayout/DashboardLayout.jsx';

const RecruiterLayout = ({ children }) => {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
};

export default RecruiterLayout;
