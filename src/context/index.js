/**
 * InterviewAI — Context Barrel Exports
 *
 * Import all contexts and hooks from this single entry point.
 *
 * Usage:
 *   import { useAuth, useDashboard } from '../context';
 */

export { AuthProvider,         useAuth }         from './AuthContext.jsx';
export { ThemeProvider,        useTheme }         from './ThemeContext.jsx';
export { NotificationProvider, useNotification }  from './NotificationContext.jsx';
export { DashboardProvider,    useDashboard }     from './DashboardContext.jsx';
export { InterviewProvider,    useInterview }     from './InterviewContext.jsx';
export { ResumeProvider,       useResume }        from './ResumeContext.jsx';
