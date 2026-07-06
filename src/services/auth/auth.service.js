/**
 * InterviewAI — Auth Service
 *
 * Handles all authentication operations.
 *
 * Phase 2: Returns Promise.resolve(dummyData)
 * Phase 3: Replace each method body with:
 *   const { data } = await axiosClient.post(ENDPOINTS.AUTH.LOGIN, payload);
 *   return data;
 *
 * Backend mapping:
 *   login()           → POST /api/auth/login
 *   register()        → POST /api/auth/register
 *   logout()          → POST /api/auth/logout
 *   refreshToken()    → POST /api/auth/refresh
 *   forgotPassword()  → POST /api/auth/forgot-password
 *   resetPassword()   → POST /api/auth/reset-password
 */

import { dummyUser } from '../../data/dashboardData.js';

const authService = {

  /**
   * Authenticate user with email and password.
   * Phase 3: POST /api/auth/login
   * Returns: { accessToken, user }
   */
  login: async ({ email, password }) => {
    await new Promise((r) => setTimeout(r, 800)); // Simulate network delay
    if (email && password) {
      return Promise.resolve({
        accessToken: 'dummy_access_token_xyz',
        user:        dummyUser,
      });
    }
    return Promise.reject({ message: 'Invalid credentials', status: 401 });
  },

  /**
   * Register a new user account.
   * Phase 3: POST /api/auth/register
   * Returns: { accessToken, user }
   */
  register: async ({ name, email, password }) => {
    await new Promise((r) => setTimeout(r, 1000));
    return Promise.resolve({
      accessToken: 'dummy_access_token_new',
      user: { ...dummyUser, name, email, _id: 'u_new' },
    });
  },

  /**
   * Log out — clears refresh token cookie server-side.
   * Phase 3: POST /api/auth/logout
   */
  logout: async () => {
    await new Promise((r) => setTimeout(r, 300));
    return Promise.resolve({ message: 'Logged out successfully' });
  },

  /**
   * Silent refresh — get new access token using httpOnly cookie.
   * Phase 3: POST /api/auth/refresh
   */
  refreshToken: async () => {
    return Promise.resolve({ accessToken: 'dummy_refreshed_token' });
  },

  /**
   * Send password reset email.
   * Phase 3: POST /api/auth/forgot-password
   */
  forgotPassword: async ({ email }) => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ message: `Reset link sent to ${email}` });
  },

  /**
   * Set new password using reset token.
   * Phase 3: POST /api/auth/reset-password
   */
  resetPassword: async ({ token, password }) => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ message: 'Password reset successfully' });
  },
};

export default authService;
