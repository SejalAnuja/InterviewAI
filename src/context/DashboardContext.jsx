/**
 * InterviewAI — DashboardContext
 *
 * Manages:
 *   - stats              — totalInterviews, avgScore, streak, readiness
 *   - scoreHistory       — array of { date, score, type }
 *   - skillBreakdown     — { dataStructures, algorithms, ... }
 *   - recentInterviews   — last 5 completed interviews
 *   - upcomingInterview  — next scheduled interview
 *   - aiInsights         — Gemini-generated tips and weak areas
 *   - calendarEvents     — activity markers for the calendar widget
 *   - weeklyActivity     — per-day interview counts
 *   - quickActions       — dashboard quick action buttons
 *   - isLoading          — global loading state for the dashboard
 *
 * Data flow:
 *   dashboardData.js → dashboardService → DashboardContext
 *   → DashboardPage → Widget components (via props only)
 *
 * Components NEVER import from this context directly —
 * they receive data through props passed by DashboardPage.
 * Only DashboardPage calls useDashboard().
 *
 * Phase 3: Each service method becomes an Axios call.
 *          Zero changes required to this context or any component.
 *
 * Backend mapping: Aggregates Analytics, Interviews, Users collections.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import dashboardService from '../services/dashboard/dashboard.service.js';

const DashboardContext = createContext(null);

export const DashboardProvider = ({ children }) => {
  const [stats,             setStats]             = useState(null);
  const [scoreHistory,      setScoreHistory]      = useState([]);
  const [skillBreakdown,    setSkillBreakdown]    = useState(null);
  const [recentInterviews,  setRecentInterviews]  = useState([]);
  const [upcomingInterview, setUpcomingInterview] = useState(null);
  const [aiInsights,        setAIInsights]        = useState(null);
  const [calendarEvents,    setCalendarEvents]    = useState([]);
  const [weeklyActivity,    setWeeklyActivity]    = useState([]);
  const [quickActions,      setQuickActions]      = useState([]);
  const [isLoading,         setIsLoading]         = useState(true);
  const [error,             setError]             = useState(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Parallel fetch — all dashboard data loads simultaneously
      const [
        statsData,
        historyData,
        skillsData,
        recentData,
        upcomingData,
        insightsData,
        calendarData,
        activityData,
        actionsData,
      ] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getScoreHistory(),
        dashboardService.getSkillBreakdown(),
        dashboardService.getRecentInterviews(),
        dashboardService.getUpcomingInterview(),
        dashboardService.getAIInsights(),
        dashboardService.getCalendarEvents(),
        dashboardService.getWeeklyActivity(),
        dashboardService.getQuickActions(),
      ]);

      setStats(statsData);
      setScoreHistory(historyData);
      setSkillBreakdown(skillsData);
      setRecentInterviews(recentData);
      setUpcomingInterview(upcomingData);
      setAIInsights(insightsData);
      setCalendarEvents(calendarData);
      setWeeklyActivity(activityData);
      setQuickActions(actionsData);
    } catch (err) {
      setError(err?.message || 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load on mount
  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const value = useMemo(() => ({
    stats,
    scoreHistory,
    skillBreakdown,
    recentInterviews,
    upcomingInterview,
    aiInsights,
    calendarEvents,
    weeklyActivity,
    quickActions,
    isLoading,
    error,
    refreshDashboard: loadDashboard,
  }), [
    stats, scoreHistory, skillBreakdown, recentInterviews,
    upcomingInterview, aiInsights, calendarEvents, weeklyActivity,
    quickActions, isLoading, error, loadDashboard,
  ]);

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export default DashboardContext;
