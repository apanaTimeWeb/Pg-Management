# Daily Operations Checklist — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Daily checklist and summary only; independent housekeeping, maintenance and complaint lifecycles stay outside this domain. Host property context is retained.

## 2. Screen Inventory & Component Responsibility Map

- `page.tsx`
- `manager_daily_operations_checklist_components/ManagerDailyOperationsChecklistHousekeeping.tsx`
- `manager_daily_operations_checklist_components/ManagerDailyOperationsChecklistInspections.tsx`
- `manager_daily_operations_checklist_components/ManagerDailyOperationsChecklistMain.tsx`
- `manager_daily_operations_checklist_components/ManagerDailyOperationsChecklistMaintenance.tsx`
- `manager_daily_operations_checklist_components/ManagerDailyOperationsChecklistStats.tsx`
- `manager_daily_operations_checklist_hooks/useManagerDailyOperationsChecklist.ts`
- `manager_daily_operations_checklist_types/ManagerDailyOperationsChecklistTypes.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_daily_operations/daily_operations_checklist; prior role root and short URL retained via redirects. Checklist interaction unchanged.

## 4. API Contract & UI Data Requirements

Existing delayed local fixtures for cleaning, repair and inspection; no verified HTTP API.

## 5. Query Key Registry & Server State

Local React state; no server query registry.

## 6. Mutation Inventory & Lifecycle Operations

Existing mark-done, mark-resolved, inspection status and checklist toggles retained; no new mutation.

## 7. Permissions and Role Rules

Property context selects mock data; server permissions unverified.

## 8. State Ownership & Architecture Flow

Hook owns mock state and derived counts; main owns checklist state; original statistics and views retained.

## 9. Offline, Loading, Empty, and Error States

Existing loading behavior preserved; runtime error/empty behavior not audited.

## 10. Security and PII Rules (Data Masking & Guards)

No new data storage or logging; backend scope not proven.

## 11. Accessibility Requirements (A11y)

Existing markup preserved; keyboard, contrast, zoom and motion audit pending.

## 12. Background Tasks & Realtime Events

Existing timeout mock only; no realtime contract.

## 13. Feature Flags & Tenant Settings

Selected property context only; no new flags.

## 14. Cache Invalidation & Consistency

Original local state updates and derived counts; no server cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source Batch 05 ec7ee2f78580; revert batch to roll back; no data migration.

## 16. Test Coverage Map & Quality Gates

Static source relocation and import check; runtime tests and build not run.

## 17. Architecture Exceptions (ADRs)

Existing mock data and host coupling remain; no waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: backend persistence, authoritative task data, UI state and permission enforcement.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders, routes and docs; full checklist not verified.

## 20. Standalone Run, Mock & Test Harness

Existing local mock hook; no fabricated MSW server contract or standalone harness.

## 21. Module Portability & Host Integration Guide

Requires ManagerPropertyContext; host build and portability not verified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; portability score NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 9; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx.
- Remaining suppression candidates: 0; UI token candidates: 5.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
