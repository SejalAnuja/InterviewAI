# data/

Dummy data files — structured to match Phase 1 MongoDB collection schemas exactly.

Files:
- dashboardData.js   — Users, Analytics, Interviews (recent/upcoming)
- analyticsData.js   — Analytics collection fields
- interviewData.js   — Interviews, Questions, Feedbacks
- notificationData.js— Notifications collection
- recruiterData.js   — Candidates, Templates

Rules:
- NEVER import from components directly
- ONLY imported by service files
- Data shapes mirror backend MongoDB schemas
- Phase 3: these files become unused as services call real APIs
