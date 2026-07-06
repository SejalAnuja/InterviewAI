# components/

Atomic Design hierarchy:

- **atoms/**      — Indivisible UI primitives (Button, Input, Badge, Avatar, Spinner, Typography)
- **molecules/**  — Combinations of atoms with a single purpose (SearchBar, StatCard, InterviewCard)
- **organisms/**  — Complex sections composed from molecules/atoms (Navbar, Sidebar, DashboardGrid)
- **charts/**     — Chart.js wrapper components (LineChart, RadarChart, BarChart, DoughnutChart)
- **layout/**     — Structural layout components (PageHeader, SectionTitle, Grid)
- **shared/**     — Components used across multiple feature areas (EmptyState, ErrorBoundary, SkeletonCard)

Rules:
- Components only render UI — no API calls, no business logic
- All data arrives via props
- Never import dummy data directly
- Co-locate .module.css with each component
