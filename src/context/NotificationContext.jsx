/**
 * InterviewAI — NotificationContext
 *
 * Manages:
 *   - notifications[]     — full notification list
 *   - unreadCount         — count of unread notifications
 *   - isLoading           — fetch in progress
 *   - markRead(id)        — mark one notification as read
 *   - markAllRead()       — mark all as read
 *   - deleteNotification(id)
 *   - refreshNotifications()
 *
 * Phase 2: Loads from notificationService → dummyNotifications
 * Phase 3: Replace polling with Socket.IO push events:
 *   socket.on('notification:new', (n) => addNotification(n))
 *   The notificationService calls remain — only delivery changes.
 *
 * Polling: Every 30s in Phase 3 as fallback when Socket.IO
 *          connection is unavailable.
 *
 * Backend mapping: Notifications collection (Phase 1 blueprint)
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import notificationService from '../services/notifications/notification.service.js';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading,     setIsLoading]     = useState(false);

  // ── Derived state ─────────────────────────────────────
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // ── Fetch on mount ────────────────────────────────────
  const refreshNotifications = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await notificationService.getNotifications();
      setNotifications(data);
    } catch {
      // Silently fail — notifications are non-critical
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshNotifications();
    // Phase 3: set up polling or Socket.IO listener here
    // const interval = setInterval(refreshNotifications, 30_000);
    // return () => clearInterval(interval);
  }, [refreshNotifications]);

  // ── Mark one as read ──────────────────────────────────
  const markRead = useCallback(async (id) => {
    // Optimistic update
    setNotifications((prev) =>
      prev.map((n) => n._id === id ? { ...n, isRead: true } : n),
    );
    try {
      await notificationService.markRead(id);
    } catch {
      // Rollback on failure
      refreshNotifications();
    }
  }, [refreshNotifications]);

  // ── Mark all as read ──────────────────────────────────
  const markAllRead = useCallback(async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    try {
      await notificationService.markAllRead();
    } catch {
      refreshNotifications();
    }
  }, [refreshNotifications]);

  // ── Delete one notification ───────────────────────────
  const deleteNotification = useCallback(async (id) => {
    setNotifications((prev) => prev.filter((n) => n._id !== id));
    try {
      await notificationService.deleteNotification(id);
    } catch {
      refreshNotifications();
    }
  }, [refreshNotifications]);

  const value = useMemo(() => ({
    notifications,
    unreadCount,
    isLoading,
    markRead,
    markAllRead,
    deleteNotification,
    refreshNotifications,
  }), [
    notifications, unreadCount, isLoading,
    markRead, markAllRead, deleteNotification, refreshNotifications,
  ]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

export default NotificationContext;
