# InterviewAI — Frontend

AI-powered Mock Interview & Career Preparation Platform.

## Tech Stack

| Layer       | Technology                                      |
|-------------|-------------------------------------------------|
| Framework   | React 19 + Vite 8                               |
| Routing     | React Router v7                                 |
| Styling     | CSS Modules + CSS Custom Properties             |
| Animation   | Framer Motion                                   |
| Charts      | Chart.js + react-chartjs-2                      |
| HTTP Client | Axios (Phase 3)                                 |
| Code Editor | Monaco Editor                                   |
| Icons       | React Icons                                     |

## Architecture

Data flow (unidirectional):
  data/ → services/ → context/ → pages/ → components (via props only)

Components never fetch data. Pages consume context. Services abstract all data access.

## Getting Started

  npm install
  npm run dev        # http://localhost:5173
  npm run build      # Production build

## Environment Variables

  cp .env.example .env
  # Phase 2: no env vars needed — all data is mocked

## Milestones

  1  Foundation (this milestone)   ✅ Complete
  2  UI Component Library          ⏳ Next
  3  Landing + Auth pages          ⏳ Planned
  4  Dashboard + Resume            ⏳ Planned
  5  Interview + Analytics + Coach ⏳ Planned
  6  Recruiter + Admin + Polish    ⏳ Planned

## Phase 3 Integration

Replace Promise.resolve(dummy) in each service with axiosClient calls.
Interceptors handle JWT injection and token refresh automatically.
Zero component changes required.
