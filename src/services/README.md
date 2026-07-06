# services/

Service layer — the bridge between Context and the backend API.

- **api/**         — Axios instance and interceptors (JWT injection, 401 refresh)
- **auth/**        — Authentication operations
- **dashboard/**   — Dashboard aggregated data
- **resume/**      — Resume upload, analysis
- **interview/**   — Interview creation, answers, evaluation
- **analytics/**   — Performance data
- **coach/**       — Career coach chat and suggestions
- **notifications/** — Notification CRUD
- **recruiter/**   — Recruiter-specific operations
- **admin/**       — Admin panel operations

Phase 2: All methods return `Promise.resolve(dummyData)`
Phase 3: Replace method bodies with `axiosClient.get(ENDPOINTS.*)` calls
         Zero UI changes required.
