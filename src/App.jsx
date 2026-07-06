/**
 * InterviewAI — App.jsx
 *
 * Root component. Responsibilities:
 *   1. Mounts all context providers in the correct order
 *   2. Renders AppRouter inside the provider tree
 *   3. Imports global styles
 *
 * Provider order matters:
 *   ThemeProvider     — no dependencies
 *   AuthProvider      — no dependencies, but must wrap everything that checks auth
 *   NotificationProvider — depends on auth (Phase 3: only fetches if authenticated)
 *   DashboardProvider — depends on auth
 *   InterviewProvider — depends on auth
 *   ResumeProvider    — depends on auth
 *
 * Phase 3: setupInterceptors() called inside AuthProvider
 *          after token is restored, so Axios has the token
 *          before any service call fires.
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';

// Global styles (must be imported before any component styles)
import './styles/globals.css';

// Context providers
import { ThemeProvider }       from './context/ThemeContext.jsx';
import { AuthProvider }        from './context/AuthContext.jsx';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { DashboardProvider }   from './context/DashboardContext.jsx';
import { InterviewProvider }   from './context/InterviewContext.jsx';
import { ResumeProvider }      from './context/ResumeContext.jsx';

// Router
import AppRouter from './router/AppRouter.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
            <DashboardProvider>
              <InterviewProvider>
                <ResumeProvider>
                  <AppRouter />
                </ResumeProvider>
              </InterviewProvider>
            </DashboardProvider>
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
