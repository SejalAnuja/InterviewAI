/**
 * InterviewAI — AppRouter
 *
 * Defines every application route with:
 *   - React.lazy() for code splitting (each page is a separate chunk)
 *   - Suspense with Skeleton fallback (no blank screens)
 *   - Layout wrappers per route group
 *   - ProtectedRoute guard (Phase 2: always passes through)
 *
 * Route groups:
 *   Public routes    → MainLayout   (Landing)
 *   Auth routes      → AuthLayout   (Login, Signup)
 *   Dashboard routes → DashboardLayout
 *   Recruiter routes → RecruiterLayout
 *   Admin routes     → AdminLayout
 *
 * Phase 3: ProtectedRoute checks AuthContext.isAuthenticated
 *          and redirects to /login if false.
 *          RoleGuard checks AuthContext.role for /recruiter and /admin.
 *
 * Never hardcode route strings — all paths come from ROUTES constants.
 */

import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { ROUTES } from '../constants/routes.js';

// Layouts
import AuthLayout       from '../layouts/AuthLayout/AuthLayout.jsx';
import DashboardLayout  from '../layouts/DashboardLayout/DashboardLayout.jsx';
import RecruiterLayout  from '../layouts/RecruiterLayout/RecruiterLayout.jsx';
import AdminLayout      from '../layouts/AdminLayout/AdminLayout.jsx';
import MainLayout       from '../layouts/MainLayout/MainLayout.jsx';

// ── Lazy page imports ─────────────────────────────────────
// Each page is a separate JS chunk — only loaded when needed.

const LandingPage          = lazy(() => import('../pages/Landing/LandingPage.jsx'));
const LoginPage            = lazy(() => import('../pages/Auth/Login/LoginPage.jsx'));
const SignupPage            = lazy(() => import('../pages/Auth/Signup/SignupPage.jsx'));

const DashboardPage        = lazy(() => import('../pages/Dashboard/DashboardPage.jsx'));
const ResumePage           = lazy(() => import('../pages/Resume/ResumePage.jsx'));
const InterviewSetupPage   = lazy(() => import('../pages/Interview/Setup/InterviewSetupPage.jsx'));
const InterviewLivePage    = lazy(() => import('../pages/Interview/Live/InterviewLivePage.jsx'));
const InterviewResultPage  = lazy(() => import('../pages/Interview/Result/InterviewResultPage.jsx'));
const AnalyticsPage        = lazy(() => import('../pages/Analytics/AnalyticsPage.jsx'));
const CareerCoachPage      = lazy(() => import('../pages/CareerCoach/CareerCoachPage.jsx'));
const HistoryPage          = lazy(() => import('../pages/History/HistoryPage.jsx'));
const NotificationsPage    = lazy(() => import('../pages/Notifications/NotificationsPage.jsx'));
const ProfilePage          = lazy(() => import('../pages/Profile/ProfilePage.jsx'));
const SettingsPage         = lazy(() => import('../pages/Settings/SettingsPage.jsx'));

const RecruiterPage        = lazy(() => import('../pages/Recruiter/RecruiterPage.jsx'));
const RecruiterCandidates  = lazy(() => import('../pages/Recruiter/Candidates/RecruiterCandidatesPage.jsx'));
const RecruiterReports     = lazy(() => import('../pages/Recruiter/Reports/RecruiterReportsPage.jsx'));

const AdminPage            = lazy(() => import('../pages/Admin/AdminPage.jsx'));
const AdminUsersPage       = lazy(() => import('../pages/Admin/Users/AdminUsersPage.jsx'));
const AdminAIUsagePage     = lazy(() => import('../pages/Admin/AIUsage/AdminAIUsagePage.jsx'));
const AdminLogsPage        = lazy(() => import('../pages/Admin/Logs/AdminLogsPage.jsx'));

const NotFoundPage         = lazy(() => import('../pages/NotFound/NotFoundPage.jsx'));

// ── Loading fallback ─────────────────────────────────────
// Shown while a lazy page chunk is being loaded.
// Never a blank screen.
const PageLoader = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'var(--bg-base)',
  }}>
    <div style={{
      width: 40,
      height: 40,
      borderRadius: '50%',
      border: '3px solid var(--accent-subtle)',
      borderTopColor: 'var(--accent)',
      animation: 'spin 700ms linear infinite',
    }} />
  </div>
);

// ── Protected Route (Phase 2: passthrough) ────────────────
// Phase 3: check useAuth().isAuthenticated → redirect to /login
// Used both as a wrapper (with children) and as a layout route element (with Outlet).
const ProtectedRoute = ({ children }) => {
  // Phase 2: always authenticated with dummy user
  return children ?? <Outlet />;
};

// ── Role Guard (Phase 2: passthrough) ─────────────────────
// Phase 3: check useAuth().role against allowedRoles
const RoleGuard = ({ children, allowedRoles }) => {
  // Phase 2: always passes
  return children ?? <Outlet />;
};

// ── Router ────────────────────────────────────────────────
const AppRouter = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <AnimatePresence mode="wait">
        <Routes>

          {/* ── Public routes ─────────────────────────── */}
          <Route element={<MainLayout />}>
            <Route path={ROUTES.LANDING} element={<LandingPage />} />
          </Route>

          {/* ── Auth routes ───────────────────────────── */}
          <Route path={ROUTES.LOGIN}  element={<AuthLayout><LoginPage  /></AuthLayout>} />
          <Route path={ROUTES.SIGNUP} element={<AuthLayout><SignupPage /></AuthLayout>} />

          {/* ── Authenticated routes ──────────────────── */}
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path={ROUTES.DASHBOARD}       element={<DashboardPage />} />
            <Route path={ROUTES.RESUME}          element={<ResumePage />} />
            <Route path={ROUTES.INTERVIEW_SETUP} element={<InterviewSetupPage />} />
            <Route path={ROUTES.INTERVIEW_LIVE}  element={<InterviewLivePage />} />
            <Route path={ROUTES.INTERVIEW_RESULT}element={<InterviewResultPage />} />
            <Route path={ROUTES.ANALYTICS}       element={<AnalyticsPage />} />
            <Route path={ROUTES.CAREER_COACH}    element={<CareerCoachPage />} />
            <Route path={ROUTES.HISTORY}         element={<HistoryPage />} />
            <Route path={ROUTES.NOTIFICATIONS}   element={<NotificationsPage />} />
            <Route path={ROUTES.PROFILE}         element={<ProfilePage />} />
            <Route path={ROUTES.SETTINGS}        element={<SettingsPage />} />
          </Route>

          {/* ── Recruiter routes ──────────────────────── */}
          <Route element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['recruiter', 'admin']}>
                <RecruiterLayout />
              </RoleGuard>
            </ProtectedRoute>
          }>
            <Route path={ROUTES.RECRUITER}             element={<RecruiterPage />} />
            <Route path={ROUTES.RECRUITER_CANDIDATES}  element={<RecruiterCandidates />} />
            <Route path={ROUTES.RECRUITER_REPORTS}     element={<RecruiterReports />} />
          </Route>

          {/* ── Admin routes ──────────────────────────── */}
          <Route element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['admin']}>
                <AdminLayout />
              </RoleGuard>
            </ProtectedRoute>
          }>
            <Route path={ROUTES.ADMIN}          element={<AdminPage />} />
            <Route path={ROUTES.ADMIN_USERS}    element={<AdminUsersPage />} />
            <Route path={ROUTES.ADMIN_AI_USAGE} element={<AdminAIUsagePage />} />
            <Route path={ROUTES.ADMIN_LOGS}     element={<AdminLogsPage />} />
          </Route>

          {/* ── Redirect /interview to /interview/setup ── */}
          <Route path={ROUTES.INTERVIEW} element={<Navigate to={ROUTES.INTERVIEW_SETUP} replace />} />

          {/* ── 404 ───────────────────────────────────── */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />

        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

export default AppRouter;
