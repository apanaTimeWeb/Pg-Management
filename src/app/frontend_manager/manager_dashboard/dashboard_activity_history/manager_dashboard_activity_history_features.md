---
feature: "manager_dashboard_activity_history"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "ed9eccfcf4159bf83b29f5b180ddd9584b899ef7"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Activity History — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

View, search and filter the existing activity history log. Manager role only; not an authorization source or backend administration screen. Existing behavior is preserved. Backend service, database schema and job contracts are not supplied.

## 2. Screen Inventory & Component Responsibility Map

Main owns the search/filter state and composes the existing header, toolbar, table and footer. Toolbar handles search and module selection; Table renders the existing log rows and empty state; utility preserves existing date formatting and filter logic; typed mock fixture preserves the six original sample logs.

Existing executable files:
- `manager_dashboard_activity_history_components/ManagerDashboardActivityHistoryMain.tsx`
- `manager_dashboard_activity_history_components/ManagerDashboardActivityHistoryToolbar.tsx`
- `manager_dashboard_activity_history_components/ManagerDashboardActivityHistoryTable.tsx`
- `manager_dashboard_activity_history_types/ManagerDashboardActivityHistoryTypes.ts`
- `manager_dashboard_activity_history_utils/ManagerDashboardActivityHistoryUtils.ts`
- `manager_dashboard_activity_history_mocks/manager_dashboard_activity_history_fixtures/manager_dashboard_activity_history.fixtures.tsx`

## 3. Navigation Contract & User Flows

Open Dashboard & Analytics → Activity History: `/frontend_manager/manager_dashboard/dashboard_activity_history`. Legacy URLs use redirects.

## 4. API Contract & UI Data Requirements

Existing mock fixture contains the extracted original static auditLogs array; no live API endpoint established.

## 5. Query Key Registry & Server State

No TanStack Query registry established in the existing implementation; no query keys invented.

## 6. Mutation Inventory & Lifecycle Operations

Search and module filter preserved; export control behavior not verified.

## 7. Permissions and Role Rules

Existing role shell uses ManagerRequireManager. Server-side permission enforcement is NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

React local searchTerm and filterModule.

## 9. Offline, Loading, Empty, and Error States

Existing table empty-state and filtering retained; canonical loading/error coverage NOT_VERIFIED.

## 10. Security and PII Rules (Data Masking & Guards)

Production tenant isolation and PII protection NOT_VERIFIED; existing browser/mock data is not proof of security.

## 11. Accessibility Requirements (A11y)

Keyboard, focus, contrast and responsive checks NOT_VERIFIED; no accessibility pass claimed.

## 12. Background Tasks & Realtime Events

No verified live socket/queue contract supplied.

## 13. Feature Flags & Tenant Settings

Property context where used; no feature-flag contract verified.

## 14. Cache Invalidation & Consistency

Existing React/mock refresh behavior retained; no new cache invalidation invented.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit `ed9eccfcf4159bf83b29f5b180ddd9584b899ef7`. Existing files moved, imports normalized, and original JSX/data extracted into local child files; revert the migration commit to restore original locations.

## 16. Test Coverage Map & Quality Gates

No new test results. Run `npx tsc --noEmit`, `npm run lint`, `npm run test`, and `npm run build` in the host; browser verification remains pending.

## 17. Architecture Exceptions (ADRs)

No approved exception recorded. Structural migration is not a waiver of existing violations.

## 18. Known Contract Gaps & Bug Log

Five executable business source files (excluding the mock fixture). Audit data is still mock-only; raw design tokens and absent standalone harness remain. Existing main's @ts-nocheck removed during typed extraction.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural paths and route entries migrated; full canonical checklist NOT_VERIFIED. See outstanding gaps; no compliance pass claimed.

## 20. Standalone Run, Mock & Test Harness

Host route: `/frontend_manager/manager_dashboard/dashboard_activity_history`. `npm run dev` in the repository. Standalone MSW/harness and host stubs not yet established; no standalone run claimed.

## 21. Module Portability & Host Integration Guide

Copy only after host dependencies are isolated and contracts/harness are verified. Register canonical route, align verified host contracts, run manager_dashboard_activity_history_mocks and live checks; current source is not yet independently portable.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration only. Portability score NOT_VERIFIED; 8/8 not claimed. Existing feature source retained; test and release gates remain open.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 8; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): none.
- Remaining suppression candidates: 0; UI token candidates: 2.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
