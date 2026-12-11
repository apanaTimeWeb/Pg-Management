# Manager Staff features

Staff directory and profile operational subviews relocated to staff_directory. Mixed Student/Staff Attendance has a separate source owner with different EMP fixtures and statuses; no identity or storage merge. Housekeeping, general student attendance, staff task services, owner directory and payroll remain unchanged. Existing legacy routes preserved. Full compliance NOT_VERIFIED.

## Batch 10 attendance ownership reconciliation

The separate EMP-* mock attendance panel, local state hook and fixture factory are now owned by `manager_staff_attendance/staff_attendance_records`. The existing mixed Student/Staff Attendance remains the sole route and retains the original tab, search, property-reset and fetch sequence; no new route or permissions. Mixed host composition imports the extracted staff panel, hook and fixture; this dependency is explicitly retained pending independent route/composition closure. No change to directory stf-* identities or persistent OwnerAttendance. Exact reverse reconstruction of the original mixed hook and JSX host passed. Full isolation and runtime/build remain NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 3; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_url_config.ts.
- Remaining suppression candidates: 0; UI token candidates: 0.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
