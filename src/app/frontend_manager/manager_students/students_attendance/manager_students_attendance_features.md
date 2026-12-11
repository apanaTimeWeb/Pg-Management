---
feature: "manager_students_attendance"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "94fbcac2ba0a437c1616005c2fc432c4f0c5079e"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Attendance — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager views student and staff attendance, searches records, selects date labels, marks student status and marks all unmarked students present. Staff tab retains original owner-restricted warning and local mock behavior. Scope is the existing Manager frontend; backend entity and service ownership is not supplied.

## 2. Screen Inventory & Component Responsibility Map

- `manager_students_attendance_components/ManagerStudentsAttendanceMain.tsx`
- `manager_students_attendance_components/ManagerStudentsAttendanceSummary.tsx`
- `manager_students_attendance_components/ManagerStudentsAttendanceTable.tsx`
- `manager_students_attendance_url_config.ts`
- `error.tsx`
- `manager_students_attendance_hooks/useManagerStudentsAttendance.ts`
- `manager_students_attendance_hooks/useManagerStudentsAttendanceActions.ts`
- `manager_students_attendance_hooks/useManagerStudentsAttendanceData.ts`
- `loading.tsx`
- `page.tsx`
- `manager_students_attendance_types/ManagerStudentsAttendanceTypes.ts`

Main owns tab, date filter and search; hook owns student/staff arrays and loading. Original helper manager_students_attendance_hooks and manager_students_attendance_types retained; no new cache semantics.

## 3. Navigation Contract & User Flows

Open Attendance → Students or Staff; `?type=staff` selects staff tab. Existing date/search controls and bulk marking preserved; `?view=reports` remains a legacy link without a separate verified report screen.

## 4. API Contract & UI Data Requirements

Existing main hook reads api.managerOperations.listStudents/listStudentAttendanceToday and calls markStudentAttendance. Existing alternative data/action manager_students_attendance_hooks retained. Staff records are mock/local.

## 5. Query Key Registry & Server State

Existing React local state; no verified TanStack Query registry. Do not invent query keys or backend contracts.

## 6. Mutation Inventory & Lifecycle Operations

Existing student mark and bulk mark present calls retained; staff marking is local only. Date labels do not establish backend historical attendance contract.

## 7. Permissions and Role Rules

Existing Manager role shell and selected-property context where used; backend permission enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Main owns tab, date filter and search; hook owns student/staff arrays and loading. Original helper manager_students_attendance_hooks and manager_students_attendance_types retained; no new cache semantics.

## 9. Offline, Loading, Empty, and Error States

Existing route loading/error and main spinner/empty UI preserved. Live asynchronous states not verified.

## 10. Security and PII Rules (Data Masking & Guards)

Original managerId fallback literal and permission assumptions remain migration debt; production actor identity and tenant enforcement require verified host contract.

## 11. Accessibility Requirements (A11y)

Existing UI preserved; keyboard, focus, labels, WCAG contrast, reduced motion and 200% zoom NOT_VERIFIED.

## 12. Background Tasks & Realtime Events

No verified background job, socket or realtime contract supplied.

## 13. Feature Flags & Tenant Settings

Existing selected property context where used; no verified feature flags.

## 14. Cache Invalidation & Consistency

Existing local managerOperations attendance service; staff records and staff actions remain local. No new cache invalidation mechanism.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e. Files moved into canonical category directories, imports adjusted and existing UI extracted where needed. Legacy redirects preserve old addresses; revert batch commit to roll back.

## 16. Test Coverage Map & Quality Gates

Static import-path and line-count verification tracked separately. Build, typecheck, lint, unit tests, E2E and browser verification not executed.

## 17. Architecture Exceptions (ADRs)

No approved rule exception. Existing legacy dependencies retained for structural migration; do not waive them for release.

## 18. Known Contract Gaps & Bug Log

Hardcoded manager actor and mock staff records; any/@ts-nocheck; raw dialogs/legacy styling; no live attendance report, historical-date contract, idempotency or standalone harness.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders and route config created; full rule-by-rule and UI/UX checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_students/students_attendance; run npm run dev in original repository. Standalone MSW scenarios, host-stubs and test harness not established.

## 21. Module Portability & Host Integration Guide

After isolating dependencies: copy submodule, register route, align verified host contracts, run local mocks and live tests. Standalone portability not established.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 or release claim.

## Batch 10 attendance ownership reconciliation

The separate EMP-* mock attendance panel, local state hook and fixture factory are now owned by `manager_staff_attendance/staff_attendance_records`. The existing mixed Student/Staff Attendance remains the sole route and retains the original tab, search, property-reset and fetch sequence; no new route or permissions. Mixed host composition imports the extracted staff panel, hook and fixture; this dependency is explicitly retained pending independent route/composition closure. No change to directory stf-* identities or persistent OwnerAttendance. Exact reverse reconstruction of the original mixed hook and JSX host passed. Full isolation and runtime/build remain NOT_VERIFIED.


## E.02c.3 — Stored attendance service ownership

`manager_manager_students_attendance_api/ManagerStudentsAttendanceApi.ts` owns the original `listStudentAttendanceToday` and `markStudentAttendance` arrow functions, still referenced by the existing managerOperationsApi object in original property order. Attendance main/data and Directory read consumers, main/action write consumers, UTC day, literal storage key, first-match update without property predicate, original statuses, profile IDs, actor values and insert/update semantics remain unchanged. Existing main hook manager-1 and alternate userId behavior retained; no new authorization, alternate-hook activation or historical-date functionality. `listStudents` remains shared migration debt across Attendance, Directory, Fees, Expenses and Rooms. No new sibling import or duplicate implementation. Full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 13; physical page entries: page.tsx.
- Local regression files: manager_students_attendance_tests/ManagerStudentsAttendanceApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_manager/manager_staff_attendance/staff_attendance_records/manager_staff_attendance_records_components/ManagerStaffAttendanceRecordsPanel.tsx, src/app/frontend_manager/manager_staff_attendance/staff_attendance_records/manager_staff_attendance_records_hooks/useManagerStaffAttendanceRecords.ts, src/app/frontend_manager/manager_staff_attendance/staff_attendance_records/manager_staff_attendance_records_mocks/manager_staff_attendance_records_fixtures/manager_staff_attendance_records.fixtures.ts, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 0; UI token candidates: 4.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
