---
feature: "manager_students_directory"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "94fbcac2ba0a437c1616005c2fc432c4f0c5079e"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Student Directory — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager lists students, searches name/phone/room, filters status, selects a student and sees their profile, room, fees, attendance and quick actions. The original dynamic student detail route shows the rent schedule and electricity bill upload interface. Owner-only rent, discounts and agreement edits remain restricted in the existing UI. Scope is the existing Manager frontend; backend entity and service ownership is not supplied.

## 2. Screen Inventory & Component Responsibility Map

- `[id]/page.tsx`
- `manager_students_directory_components/ManagerStudentsDirectoryDetailMain.tsx`
- `manager_students_directory_components/ManagerStudentsDirectoryDrawer.tsx`
- `manager_students_directory_components/ManagerStudentsDirectoryMain.tsx`
- `manager_students_directory_components/ManagerStudentsDirectoryTable.tsx`
- `manager_students_directory_components/manager_students_directory_modals/ManagerStudentsDirectoryBillUploadModal.tsx`
- `manager_students_directory_components/manager_students_directory_modals/ManagerStudentsDirectoryEditProfileModal.tsx`
- `manager_students_directory_url_config.ts`
- `error.tsx`
- `manager_students_directory_hooks/useManagerStudentsDirectory.ts`
- `loading.tsx`
- `page.tsx`
- `manager_students_directory_types/ManagerStudentsDirectoryTypes.ts`

Existing hook reads selected property and owns list/loading state; screen owns search, status filter, selected student and modal state. Selected student now re-syncs to refreshed list; no-selection fallback prevents dereference. Detail owns invoice and bill-modal state.

## 3. Navigation Contract & User Flows

All Students → search/status filter → select a candidate → existing profile information or edit dialog. Dynamic student detail remains at students_directory/[id]; existing detail links and old URLs are migrated.

## 4. API Contract & UI Data Requirements

Existing useManagerStudents reads api.managerOperations.listStudents, listStudentAttendanceToday, and owner financeApi.seedMonthlyInvoices/listInvoices. Detail uses api.students.getById, owner financeApi and studentOperationsApi. These are existing browser-backed dependencies; no verified HTTP contract supplied.

## 5. Query Key Registry & Server State

Existing React local state; no verified TanStack Query registry. Do not invent query keys or backend contracts.

## 6. Mutation Inventory & Lifecycle Operations

Existing profile modal only closes and alerts; no persistence implemented. Existing detail checkout and electricity bill upload callbacks retained, but backend authorization and success not verified.

## 7. Permissions and Role Rules

Existing Manager role shell and selected-property context where used; backend permission enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Existing hook reads selected property and owns list/loading state; screen owns search, status filter, selected student and modal state. Selected student now re-syncs to refreshed list; no-selection fallback prevents dereference. Detail owns invoice and bill-modal state.

## 9. Offline, Loading, Empty, and Error States

Existing route error/loading files and list empty state preserved. Selected-student null fallback added. Live error/offline/partial state coverage NOT_VERIFIED.

## 10. Security and PII Rules (Data Masking & Guards)

Student contact details, profile and invoices are sensitive. Existing Owner/Student imports and local store are not proof of property or tenant authorization. No new PII logging introduced.

## 11. Accessibility Requirements (A11y)

Existing UI preserved; keyboard, focus, labels, WCAG contrast, reduced motion and 200% zoom NOT_VERIFIED.

## 12. Background Tasks & Realtime Events

No verified background job, socket or realtime contract supplied.

## 13. Feature Flags & Tenant Settings

Existing selected property context where used; no verified feature flags.

## 14. Cache Invalidation & Consistency

Existing browser service reads; existing profile edits are not saved. No new cache invalidation mechanism.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e. Files moved into canonical category directories, imports adjusted and existing UI extracted where needed. Legacy redirects preserve old addresses; revert batch commit to roll back.

## 16. Test Coverage Map & Quality Gates

Static import-path and line-count verification tracked separately. Build, typecheck, lint, unit tests, E2E and browser verification not executed.

## 17. Architecture Exceptions (ADRs)

No approved rule exception. Existing legacy dependencies retained for structural migration; do not waive them for release.

## 18. Known Contract Gaps & Bug Log

Cross-role business imports; any/@ts-nocheck; hardcoded colors; raw confirmation/alerts; edit form mock success; incomplete quick-action wiring; standalone harness and verified financial/storage contracts absent.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders and route config created; full rule-by-rule and UI/UX checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_students/students_directory; run npm run dev in original repository. Standalone MSW scenarios, host-stubs and test harness not established.

## 21. Module Portability & Host Integration Guide

After isolating dependencies: copy submodule, register route, align verified host contracts, run local mocks and live tests. Standalone portability not established.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 or release claim.

## E.02a — Retained student account creation component

`manager_students_directory_components/manager_students_directory_modals/ManagerAddStudentModal.tsx` is the unchanged legacy account-onboarding modal, previously in the role-wide manager_students_directory_components folder. Its responsibility is creating a student account (including room/bed assignment, stay and parent details), not the distinct existing five-step arrival/check-in transaction. The pinned E.01 graph found zero direct or transitive consumers and zero raw-only source matches. This is source ownership only: no new entry point, route, activation, data or duplicate implementation. Existing ManagerApi room/bed/student and session dependencies, form state, dates, calculations, callbacks and styles remain unchanged. Full dependency firewall and UI/UX compliance NOT_VERIFIED. Historical evidence reports retain their original pinned paths.


## E.02c.3 — Attendance read dependency and shared roster

`listStudentAttendanceToday` now has its sole implementation in `manager_students/students_attendance/students_attendance_api/ManagerStudentsAttendanceApi.ts`; the existing Directory hook still calls `api.managerOperations.listStudentAttendanceToday` with no source change or new direct sibling import. `listStudents` remains in the original Operations aggregate because six caller files share its profile/user/room join contract. Preserve existing invoice seeding/read order, profile IDs, dues calculation, attendance mapping and all fallback values. This is a retained dependency, not an approved firewall exception. Full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 14; physical page entries: [id]/page.tsx, page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_owner/owner_lib/owner_api/OwnerFinance.ts, src/app/frontend_student/student_lib/student_api/StudentOperations.ts.
- Remaining suppression candidates: 0; UI token candidates: 8.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
