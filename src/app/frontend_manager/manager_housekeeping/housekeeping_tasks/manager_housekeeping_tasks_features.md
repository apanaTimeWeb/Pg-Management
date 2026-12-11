# housekeeping_tasks — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Original routed sample status screen preserved; alternate functional local task table retained inactive. Search state and sample records remain. Alternate hook toggles pending/completed; no verified server persistence. Original sample buttons have no handlers; no new interactions invented.

## 2. Screen Inventory & Component Responsibility Map

- `manager_housekeeping_tasks_components/ManagerHousekeepingTasksStatusPage.tsx`
- `manager_housekeeping_tasks_components/ManagerHousekeepingTasksMain.tsx`
- `manager_housekeeping_tasks_hooks/useManagerHousekeepingTasks.ts`
- `page.tsx`
- `manager_housekeeping_tasks_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical route /frontend_manager/manager_housekeeping/housekeeping_tasks; legacy routes preserved in batch routing.

## 4. API Contract & UI Data Requirements

Original routed sample status screen preserved; alternate functional local task table retained inactive. Search state and sample records remain. Alternate hook toggles pending/completed; no verified server persistence. Original sample buttons have no handlers; no new interactions invented.

## 5. Query Key Registry & Server State

Existing local React state; no verified server query registry.

## 6. Mutation Inventory & Lifecycle Operations

Original routed sample status screen preserved; alternate functional local task table retained inactive. Search state and sample records remain. Alternate hook toggles pending/completed; no verified server persistence. Original sample buttons have no handlers; no new interactions invented.

## 7. Permissions and Role Rules

Host property context for existing mock manager_housekeeping_tasks_hooks; backend authorization not verified.

## 8. State Ownership & Architecture Flow

Existing hook and UI state ownership retained. No new writes.

## 9. Offline, Loading, Empty, and Error States

Original loading and empty states retained; runtime not audited.

## 10. Security and PII Rules (Data Masking & Guards)

No new data logging or storage; backend scope unverified.

## 11. Accessibility Requirements (A11y)

Original markup; contrast, keyboard and motion audit pending.

## 12. Background Tasks & Realtime Events

Existing delay mock only; no verified realtime.

## 13. Feature Flags & Tenant Settings

No new flags.

## 14. Cache Invalidation & Consistency

Original local state updates; no server cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source Batch 05 ec7ee2f78580; revert commits to roll back; no data migration.

## 16. Test Coverage Map & Quality Gates

Static structural checks; build, lint, tests and browser not run.

## 17. Architecture Exceptions (ADRs)

Existing mocks and host coupling are gaps, not waivers.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: Original routed sample status screen preserved; alternate functional local task table retained inactive. Search state and sample records remain. Alternate hook toggles pending/completed; no verified server persistence. Original sample buttons have no handlers; no new interactions invented.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural migration only; full compliance not verified.

## 20. Standalone Run, Mock & Test Harness

Existing local fixtures; no standalone harness or invented MSW contract.

## 21. Module Portability & Host Integration Guide

Requires existing host property context; portability not verified.

## 22. Deliverables & Version History (8/8 Portability Score)

Version 1; portability score NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 5; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts.
- Remaining suppression candidates: 0; UI token candidates: 2.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
