# Manager Dashboard & Analytics — domain map

Status: PARTIAL — structural migration only. Original source commit: ed9eccfcf4159bf83b29f5b180ddd9584b899ef7.

Primary role navigation: Dashboard & Analytics. Default route: /frontend_manager/manager_dashboard/dashboard_overview.

| Submodule | Existing source | Scope |
|---|---|---|
| dashboard_overview | manager_dashboard | View property dashboard KPIs, operational alerts, quick actions, tasks, and attendance/meal indicators. |
| dashboard_reports | manager_reports | View existing report categories: Students, Occupancy, Attendance, Fees, Leave, Complaints, Mess and Inventory. |
| dashboard_activity_history | manager_activity_history | View, search and filter the existing activity history log. |

The domain shell owns navigation only. Business code stays within submodule folders. Legacy report/activity URLs are handled by Next redirects; no duplicate route directories are kept. No live backend contract or runtime verification is claimed.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 3; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_url_config.ts, src/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_url_config.ts, src/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_url_config.ts.
- Remaining suppression candidates: 0; UI token candidates: 0.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
