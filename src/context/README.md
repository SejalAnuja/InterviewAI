# context/

All React Context providers and their custom hooks.

| Context             | Manages                                         | Consumer           |
|---------------------|-------------------------------------------------|--------------------|
| AuthContext         | user, role, isAuthenticated, login, logout       | Entire app         |
| ThemeContext        | theme, toggleTheme                               | Settings, Sidebar  |
| NotificationContext | notifications[], unreadCount, markRead           | Navbar, NotifPage  |
| DashboardContext    | stats, charts, insights, recentInterviews        | DashboardPage only |
| InterviewContext    | questions, answers, sessionStatus, results       | Interview pages    |
| ResumeContext       | resumes[], activeResume, upload/analyze actions  | Resume, Dashboard  |

Data flow: Service → Context → Page → Component (via props)
Components never consume context directly — only pages do.
