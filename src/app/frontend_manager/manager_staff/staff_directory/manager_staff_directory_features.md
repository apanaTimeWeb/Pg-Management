# Staff Directory — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Staff directory and existing selected-profile operational views. No independent schedule/task workflow or payroll access inferred. Profile attendance is a local demonstration coupled to staff roster; separate mixed Student/Staff Attendance now has source ownership separated; existing route and behavior retained. No mock identity mapping.

## 2. Screen Inventory & Component Responsibility Map

- `manager_staff_directory_types/ManagerStaffDirectoryViewTypes.ts`
- `manager_staff_directory_components/ManagerStaffDirectoryPlusIcon.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryHeader.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryRoster.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryProfileHeader.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryTabs.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryOverview.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryDuties.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryTasks.tsx`
- `manager_staff_directory_components/ManagerStaffDirectoryMain.tsx`
- `manager_staff_directory_components/manager_staff_directory_views/ManagerStaffDirectoryLegacyList.tsx`
- `manager_staff_directory_hooks/useManagerStaffDirectory.ts`
- `manager_staff_directory_types/ManagerStaffDirectoryTypes.ts`
- `page.tsx`
- `manager_staff_directory_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_staff/staff_directory; original overview tab and selected staff, search, duty/task tabs, legacy /manager/staff and /frontend_manager/manager_staff preserved. Existing view query values forwarded but not consumed by original screen. Separate student attendance ?type=staff route unchanged.

## 4. API Contract & UI Data Requirements

No service calls in this hook; local property context gates delayed fixtures. OwnerTeam staff profiles/USERS and STAFF storage, OwnerAttendance STAFF_ATTENDANCE record, OwnerPayroll salary payments and Staff staffOperations task storage are distinct contracts, not connected to these local fixtures.

## 5. Query Key Registry & Server State

Local React state only; no query registry.

## 6. Mutation Inventory & Lifecycle Operations

markAttendance updates or adds by staffId and UTC date; addStaff prepends to local list, inactive. Original prompt permits Present/Absent/On Leave only. No new writes or persisted payroll/task/duty changes.

## 7. Permissions and Role Rules

Owner-restricted salary, bonuses and sensitive HR notice preserved; no backend authorization claim. No new role or actor IDs.

## 8. State Ownership & Architecture Flow

Original StaffMember/StaffAttendance shapes unchanged; view projection role labels, selectedStaff snapshot, search, auto-selection, active tab, date and badges preserved. Hook mock delay and four stf IDs plus two attendance records retained exactly.

## 9. Offline, Loading, Empty, and Error States

Existing spinner and unselected placeholder; no original route-specific loading/error files. No new boundary or behavior invented.

## 10. Security and PII Rules (Data Masking & Guards)

No new storage, PII exposure, identity mappings or logs. Existing mock phone fields and authorization gaps retained.

## 11. Accessibility Requirements (A11y)

Original markup, keyboard/prompt behavior and legacy palette preserved; accessibility, contrast, motion and responsive audit pending.

## 12. Background Tasks & Realtime Events

Existing 400ms timer with no cleanup retained; midnight task reset text is not an implemented scheduler.

## 13. Feature Flags & Tenant Settings

No new settings or flags.

## 14. Cache Invalidation & Consistency

Existing state reset and local updates only; selected profile can remain stale after update, preserved.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 706ac811e3ae; revert batch to roll back; no data migration.

## 16. Test Coverage Map & Quality Gates

Static reconstruction and tree/import checks; build, runtime, lint and tests not executed.

## 17. Architecture Exceptions (ADRs)

Staff directory local attendance is distinct from student attendance mixed-screen EMP fixtures and stored OwnerAttendance; independent manager staff-attendance route/host composition closure remains unresolved to avoid new route/state semantics. No approved waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: persistent directory/attendance, schedule/task actions, performance note, payroll integration and query-view wiring. Original default assigned area, reporting time, weekly off, leave count and task examples retained. Shared ManagerApi transitive OwnerFood missing outside this scope.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical route/category folders and docs; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original hook fixtures remain local with exact date expressions; no fabricated MSW/test harness.

## 21. Module Portability & Host Integration Guide

Existing manager property context and role shell; portability unverified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; full 8/8 portability NOT_VERIFIED.

## Batch 10 attendance ownership reconciliation

The separate EMP-* mock attendance panel, local state hook and fixture factory are now owned by `manager_staff_attendance/staff_attendance_records`. The existing mixed Student/Staff Attendance remains the sole route and retains the original tab, search, property-reset and fetch sequence; no new route or permissions. Mixed host composition imports the extracted staff panel, hook and fixture; this dependency is explicitly retained pending independent route/composition closure. No change to directory stf-* identities or persistent OwnerAttendance. Exact reverse reconstruction of the original mixed hook and JSX host passed. Full isolation and runtime/build remain NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 15; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx.
- Remaining suppression candidates: 1; UI token candidates: 6.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Null-normalized selection; no staff or attendance storage changes.
