# Staff Attendance Records — Feature Map

## 1. Scope and Non-Scope

This source-only bounded context owns the existing EMP-* staff attendance sample panel, mock records and local update. It is not newly routed: the existing mixed student/staff attendance composition remains the sole route, including ?type=staff and in-page tab toggles. The existing mixed host calls the local state hook, clears/seeds it in exactly the original student fetch sequence, and passes filtered rows and handler to the panel. This is a documented composition dependency, not fully autonomous routing or an approved isolation waiver. Directory stf-* fixtures, OwnerAttendance persistent records and OwnerPayroll contracts are distinct and unchanged. No new persistent records, role rights, identity mapping, route or workflows.

## 2. Screen Inventory & Component Responsibility Map

ManagerStaffAttendanceRecordsPanel, local state hook, source fixture factory, local structural manager_staff_attendance_records_types.

## 3. Navigation Contract & User Flows

Existing /frontend_manager/manager_students/students_attendance?type=staff remains authoritative. Existing mixed tab state and shared date/search retained. No new navigation.

## 4. API Contract & UI Data Requirements

No staff service call; original student service reads retained in host; local staff records are seeded only after successful student reads.

## 5. Query Key Registry & Server State

Local React state; no server cache.

## 6. Mutation Inventory & Lifecycle Operations

Original local status and timestamp mapping retained; no storage writes.

## 7. Permissions and Role Rules

Original Owner restricted area notice. No server permission claims.

## 8. State Ownership & Architecture Flow

Staff state and mutation owned here; host retains exact clearing/seeding order, date filter and search. No sharing with directory manager_staff_attendance_records_mocks.

## 9. Offline, Loading, Empty, and Error States

Original host loading, error and empty behavior.

## 10. Security and PII Rules

No real identities or new PII; no new writes.

## 11. Accessibility Requirements

Original markup and status controls retained; runtime/accessibility not verified.

## 12. Background Tasks & Realtime Events

None introduced.

## 13. Feature Flags & Tenant Settings

None introduced.

## 14. Cache Invalidation & Consistency

Original property reset and local updates retained.

## 15. Migration, Rollback & Edge Cases

Baseline 706ac811e3ae; revert batch; no storage migration.

## 16. Test Coverage Map & Quality Gates

Static source checks only, no build/runtime.

## 17. Architecture Exceptions

Mixed host composition imports leaf hook/panel/fixture; canonical standalone route and full isolation remain pending. No approved waiver.

## 18. Known Contract Gaps & Bug Log

No persistence, no identity contract, no verified Owner staff mapping.

## 19. Rule Compliance Checklist

Source ownership separated; full rule compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original four EMP fixtures preserved; no invented MSW.

## 21. Module Portability & Host Integration Guide

Host composition and React required; standalone portability unverified.

## 22. Deliverables & Version History

Batch 10 source ownership migration; 8/8 portability NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 5; physical page entries: none; no route invented.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): none.
- Remaining suppression candidates: 0; UI token candidates: 1.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
