# layouts/

Page-level layout wrappers — define the structural chrome around page content.

| Layout           | Used by                          | Structure                        |
|------------------|----------------------------------|----------------------------------|
| MainLayout       | Landing page                     | Navbar + content + Footer        |
| AuthLayout       | Login, Signup                    | Brand panel + Form panel         |
| DashboardLayout  | All authenticated pages          | Sidebar + Navbar + content       |
| RecruiterLayout  | /recruiter/* pages               | Extends DashboardLayout          |
| AdminLayout      | /admin/* pages                   | Extends DashboardLayout          |
