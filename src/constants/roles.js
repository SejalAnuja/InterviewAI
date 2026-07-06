/**
 * InterviewAI — Role Constants
 *
 * These role strings must exactly match the backend User model's
 * role enum: ['user', 'recruiter', 'admin']
 *
 * Backend mapping: User.model.js → role field
 * Used by: AuthContext, Sidebar, ProtectedRoute, RBAC guards
 */

export const ROLES = {
  USER:      'user',
  RECRUITER: 'recruiter',
  ADMIN:     'admin',
};

/**
 * Permissions matrix — mirrors the backend RBAC design.
 * Used by UI to conditionally render role-specific sections.
 */
export const PERMISSIONS = {
  // Routes accessible to each role
  [ROLES.USER]: [
    'dashboard', 'resume', 'interview', 'analytics',
    'history', 'career-coach', 'profile', 'settings', 'notifications',
  ],
  [ROLES.RECRUITER]: [
    'dashboard', 'resume', 'interview', 'analytics',
    'history', 'career-coach', 'profile', 'settings', 'notifications',
    'recruiter', 'recruiter/candidates', 'recruiter/reports',
  ],
  [ROLES.ADMIN]: [
    'dashboard', 'resume', 'interview', 'analytics',
    'history', 'career-coach', 'profile', 'settings', 'notifications',
    'recruiter', 'recruiter/candidates', 'recruiter/reports',
    'admin', 'admin/users', 'admin/ai-usage', 'admin/logs',
  ],
};

/**
 * Role display metadata — used by Navbar badge and Profile page.
 */
export const ROLE_META = {
  [ROLES.USER]: {
    label:  'Candidate',
    color:  'info',
  },
  [ROLES.RECRUITER]: {
    label:  'Recruiter',
    color:  'success',
  },
  [ROLES.ADMIN]: {
    label:  'Admin',
    color:  'warning',
  },
};
