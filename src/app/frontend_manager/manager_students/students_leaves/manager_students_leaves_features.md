---
feature: "manager_students_leaves"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "94fbcac2ba0a437c1616005c2fc432c4f0c5079e"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Leave / Outing — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager views leave requests, filters/searches students, reviews reasons and timing, approves/rejects, marks exit/return, and opens the original emergency leave form. Older alternative leave screen is retained as inactive reference. Scope is the existing Manager frontend; backend entity and service ownership is not supplied.

## 2. Screen Inventory & Component Responsibility Map

- `manager_students_leaves_components/ManagerStudentsLeavesDetails.tsx`
- `manager_students_leaves_components/ManagerStudentsLeavesMain.tsx`
- `manager_students_leaves_components/manager_students_leaves_modals/ManagerStudentsLeavesEmergencyModal.tsx`
- `manager_students_leaves_components/manager_students_leaves_views/ManagerStudentsLeavesLegacyMain.tsx`
- `manager_students_leaves_url_config.ts`
- `manager_students_leaves_hooks/useManagerStudentsLeaves.ts`
- `manager_students_leaves_mocks/manager_students_leaves_fixtures/manager_students_leaves.fixtures.ts`
- `page.tsx`
- `manager_students_leaves_types/ManagerStudentsLeavesTypes.ts`
- `manager_students_leaves_utils/ManagerStudentsLeavesUtils.ts`

Hook owns demo records/loading; main owns filter, selected leave and emergency modal. Existing detail and emergency JSX extracted; selected request re-syncs on list refresh.

## 3. Navigation Contract & User Flows

Open leave page, filter requests, select a request, inspect lifecycle, trigger existing local action. `?status=pending/approved/active` selects existing filter; existing history link retained, without separate verified history screen.

## 4. API Contract & UI Data Requirements

Existing useManagerLeaves uses extracted INITIAL_LEAVES mock fixture and simulated delay; no verified service or HTTP endpoint. Legacy alternative screen retains own local mock data.

## 5. Query Key Registry & Server State

Existing React local state; no verified TanStack Query registry. Do not invent query keys or backend contracts.

## 6. Mutation Inventory & Lifecycle Operations

Existing status update changes local list and audit note; reject uses prompt; emergency form only closes/alerts, no persistent emergency record.

## 7. Permissions and Role Rules

Existing Manager role shell and selected-property context where used; backend permission enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Hook owns demo records/loading; main owns filter, selected leave and emergency modal. Existing detail and emergency JSX extracted; selected request re-syncs on list refresh.

## 9. Offline, Loading, Empty, and Error States

Existing spinner, filtered empty list and unselected detail state preserved. No live server error or offline contract.

## 10. Security and PII Rules (Data Masking & Guards)

Contact, destination, and leave reasons are sensitive. Existing hardcoded managerId and demonstration contacts must not imply real actor or tenant security.

## 11. Accessibility Requirements (A11y)

Existing UI preserved; keyboard, focus, labels, WCAG contrast, reduced motion and 200% zoom NOT_VERIFIED.

## 12. Background Tasks & Realtime Events

No verified background job, socket or realtime contract supplied.

## 13. Feature Flags & Tenant Settings

Existing selected property context where used; no verified feature flags.

## 14. Cache Invalidation & Consistency

Original sample leave list extracted to local manager_students_leaves_mocks; no new business data. No new cache invalidation mechanism.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e. Files moved into canonical category directories, imports adjusted and existing UI extracted where needed. Legacy redirects preserve old addresses; revert batch commit to roll back.

## 16. Test Coverage Map & Quality Gates

Static import-path and line-count verification tracked separately. Build, typecheck, lint, unit tests, E2E and browser verification not executed.

## 17. Architecture Exceptions (ADRs)

No approved rule exception. Existing legacy dependencies retained for structural migration; do not waive them for release.

## 18. Known Contract Gaps & Bug Log

No persistent leave/exit/return/emergency service; raw prompt/alert; mock-only behavior; missing runtime states and standalone harness.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders and route config created; full rule-by-rule and UI/UX checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_students/students_leaves; run npm run dev in original repository. Standalone MSW scenarios, host-stubs and test harness not established.

## 21. Module Portability & Host Integration Guide

After isolating dependencies: copy submodule, register route, align verified host contracts, run local manager_students_leaves_mocks and live tests. Standalone portability not established.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 or release claim.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 10; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx.
- Remaining suppression candidates: 1; UI token candidates: 5.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Null-safe row selection during initial render and empty-state transitions; original statuses and mutation callbacks unchanged.
