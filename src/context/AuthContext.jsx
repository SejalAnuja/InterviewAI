/**
 * InterviewAI — AuthContext
 *
 * Manages:
 *   - isAuthenticated flag
 *   - user object (matches backend User model shape)
 *   - role string ('user' | 'recruiter' | 'admin')
 *   - accessToken (in memory — never localStorage in production)
 *   - login(), logout(), updateUser() actions
 *
 * Phase 2: Dummy user data — login() resolves immediately.
 * Phase 3: login() calls authService.login() → stores accessToken
 *          in memory, refresh token handled by httpOnly cookie.
 *          setupInterceptors() called here to attach token to Axios.
 *
 * Backend mapping:
 *   - user shape mirrors Users MongoDB collection (Phase 1 blueprint)
 *   - role mirrors RBAC roles: ['user', 'recruiter', 'admin']
 *   - Used by: Sidebar (role-based sections), ProtectedRoute,
 *              Navbar (role badge), all service calls (token injection)
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import authService from '../services/auth/auth.service.js';
import { ROLES }   from '../constants/roles.js';

// ── Context creation ──────────────────────────────────────
const AuthContext = createContext(null);

// ── Dummy user for Phase 2 development ───────────────────
const DUMMY_USER = {
  _id:          'u_001',
  name:         'Sejal Sharma',
  email:        'sejal@kiit.ac.in',
  role:         ROLES.USER,
  avatar:       null,
  college:      'KIIT University',
  degree:       'B.Tech Computer Science',
  targetRole:   'Software Engineer',
  dailyStreak:  7,
  weeklyGoal:   5,
  weeklyProgress: 3,
  isEmailVerified: true,
};

// ── Provider ──────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user,            setUser]            = useState(null);
  const [accessToken,     setAccessToken]     = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading,       setIsLoading]       = useState(true); // true while checking session

  // ── Phase 2: Auto-login with dummy user on mount ──────
  // Phase 3: Replace with a silent token refresh call:
  //   authService.refreshToken() → if success, restore session
  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Phase 2: always restores dummy session
        await new Promise((r) => setTimeout(r, 300));
        setUser(DUMMY_USER);
        setAccessToken('dummy_access_token');
        setIsAuthenticated(true);
      } catch {
        // No valid session — user stays logged out
      } finally {
        setIsLoading(false);
      }
    };
    restoreSession();
  }, []);

  // ── login ─────────────────────────────────────────────
  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    try {
      const { accessToken: token, user: userData } = await authService.login(credentials);
      setAccessToken(token);
      setUser(userData);
      setIsAuthenticated(true);
      // Phase 3: setupInterceptors(() => token, logout) called here
      return { success: true };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── logout ────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setAccessToken(null);
      setIsAuthenticated(false);
    }
  }, []);

  // ── updateUser (profile edits) ────────────────────────
  const updateUser = useCallback((updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  }, []);

  // ── Role helpers ──────────────────────────────────────
  const isAdmin     = user?.role === ROLES.ADMIN;
  const isRecruiter = user?.role === ROLES.RECRUITER || isAdmin;
  const isUser      = user?.role === ROLES.USER;

  // ── DEV ONLY: role switcher for Phase 2 testing ───────
  // Lets you switch roles in the UI without a real backend.
  // Remove in Phase 3.
  const devSwitchRole = useCallback((role) => {
    setUser((prev) => prev ? { ...prev, role } : prev);
  }, []);

  // ── Memoized value ────────────────────────────────────
  const value = useMemo(() => ({
    // State
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    role: user?.role ?? null,
    // Role helpers
    isAdmin,
    isRecruiter,
    isUser,
    // Actions
    login,
    logout,
    updateUser,
    // Dev utility (Phase 2 only)
    devSwitchRole,
  }), [
    user, accessToken, isAuthenticated, isLoading,
    isAdmin, isRecruiter, isUser,
    login, logout, updateUser, devSwitchRole,
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ── Custom hook ───────────────────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
