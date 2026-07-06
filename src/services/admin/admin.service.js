/**
 * InterviewAI — Admin Service
 *
 * Phase 2: Returns dummy data.
 * Phase 3: Replace with axiosClient calls to /api/admin/*
 */

const dummyPlatformStats = {
  totalUsers:       1248,
  activeToday:        87,
  totalInterviews:  4392,
  avgScore:           71,
  totalAICost:     '$234.50',
  newUsersThisWeek:   43,
};

const dummyUsers = Array.from({ length: 10 }, (_, i) => ({
  _id:       `u_${i + 1}`,
  name:      ['Arjun Mehta', 'Priya Nair', 'Rohit Verma', 'Sneha Patel', 'Karan Singh', 'Divya Rao', 'Amit Kumar', 'Pooja Joshi', 'Raj Sharma', 'Nisha Iyer'][i],
  email:     `user${i + 1}@example.com`,
  role:      i === 0 ? 'recruiter' : 'user',
  isBanned:  i === 9,
  createdAt: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000).toISOString(),
  lastLogin: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
}));

const adminService = {

  /** Phase 3: GET /api/admin/stats */
  getStats: async () => {
    await new Promise((r) => setTimeout(r, 400));
    return Promise.resolve(dummyPlatformStats);
  },

  /** Phase 3: GET /api/admin/users */
  getUsers: async ({ page = 1, limit = 10 } = {}) => {
    await new Promise((r) => setTimeout(r, 500));
    return Promise.resolve({ users: dummyUsers, total: 1248, page, limit });
  },

  /** Phase 3: PUT /api/admin/users/:id/ban */
  banUser: async (userId, ban = true) => {
    return Promise.resolve({ message: ban ? 'User banned' : 'User unbanned' });
  },

  /** Phase 3: DELETE /api/admin/users/:id */
  deleteUser: async (userId) => {
    return Promise.resolve({ message: 'User deleted' });
  },

  /** Phase 3: GET /api/admin/ai-usage */
  getAIUsage: async () => {
    return Promise.resolve([
      { feature: 'resume_analysis',     totalTokens: 120000, estimatedCostUSD: 0.48, count: 234 },
      { feature: 'question_generation', totalTokens: 380000, estimatedCostUSD: 1.52, count: 892 },
      { feature: 'evaluation',          totalTokens: 450000, estimatedCostUSD: 1.80, count: 1050 },
      { feature: 'coach_chat',          totalTokens: 200000, estimatedCostUSD: 0.80, count: 430 },
    ]);
  },

  /** Phase 3: GET /api/admin/logs */
  getLogs: async () => {
    return Promise.resolve([
      { _id: 'log_1', action: 'ban_user',    adminId: 'u_admin', targetUserId: 'u_9', performedAt: new Date().toISOString() },
      { _id: 'log_2', action: 'delete_user', adminId: 'u_admin', targetUserId: 'u_5', performedAt: new Date(Date.now() - 3600000).toISOString() },
    ]);
  },
};

export default adminService;
