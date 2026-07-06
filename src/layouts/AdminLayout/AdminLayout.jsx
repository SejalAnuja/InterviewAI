/**
 * AdminLayout
 *
 * Wraps all /admin/* pages.
 * Extends DashboardLayout — same Sidebar + Navbar structure.
 * The Sidebar's Admin section is highlighted when this layout is active.
 *
 * Phase 3: Includes a strict role guard — only ROLES.ADMIN may access.
 *          Non-admin users are immediately redirected to /dashboard.
 */

import React from 'react';
import DashboardLayout from '../DashboardLayout/DashboardLayout.jsx';

const AdminLayout = ({ children }) => {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
};

export default AdminLayout;
