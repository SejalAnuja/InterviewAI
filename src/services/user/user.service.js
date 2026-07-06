/**
 * InterviewAI — User Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/user/*
 *
 * Backend mapping:
 *   getProfile()    → GET    /api/user/profile
 *   updateProfile() → PUT    /api/user/profile
 *   changePassword()→ PUT    /api/user/password
 *   uploadAvatar()  → PUT    /api/user/avatar
 *   deleteAccount() → DELETE /api/user/account
 */

import { dummyProfile, dummySettings } from '../../data/profileData.js';

const userService = {

  getProfile: async () => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve(dummyProfile);
  },

  updateProfile: async (updates) => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ ...dummyProfile, ...updates });
  },

  changePassword: async ({ currentPassword, newPassword }) => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ message: 'Password updated successfully' });
  },

  uploadAvatar: async (formData) => {
    await new Promise((r) => setTimeout(r, 1000));
    return Promise.resolve({ avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sejal' });
  },

  deleteAccount: async () => {
    await new Promise((r) => setTimeout(r, 600));
    return Promise.resolve({ message: 'Account deleted' });
  },

  getSettings: async () => {
    return Promise.resolve(dummySettings);
  },

  updateSettings: async (updates) => {
    return Promise.resolve({ ...dummySettings, ...updates });
  },
};

export default userService;
