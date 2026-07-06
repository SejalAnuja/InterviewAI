/**
 * InterviewAI — Notification Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/notifications/*
 *
 * Backend mapping:
 *   getNotifications()  → GET /api/notifications
 *   getUnreadCount()    → GET /api/notifications/unread-count
 *   markRead()          → PUT /api/notifications/:id/read
 *   markAllRead()       → PUT /api/notifications/read-all
 *   deleteNotification()→ DELETE /api/notifications/:id
 */

import { dummyNotifications } from '../../data/notificationData.js';

const notificationService = {

  /** Phase 3: GET /api/notifications */
  getNotifications: async () => {
    await new Promise((r) => setTimeout(r, 300));
    return Promise.resolve(dummyNotifications);
  },

  /** Phase 3: GET /api/notifications/unread-count */
  getUnreadCount: async () => {
    const unread = dummyNotifications.filter((n) => !n.isRead).length;
    return Promise.resolve({ count: unread });
  },

  /** Phase 3: PUT /api/notifications/:id/read */
  markRead: async (id) => {
    return Promise.resolve({ message: 'Notification marked as read', id });
  },

  /** Phase 3: PUT /api/notifications/read-all */
  markAllRead: async () => {
    return Promise.resolve({ message: 'All notifications marked as read' });
  },

  /** Phase 3: DELETE /api/notifications/:id */
  deleteNotification: async (id) => {
    return Promise.resolve({ message: 'Notification deleted', id });
  },
};

export default notificationService;
