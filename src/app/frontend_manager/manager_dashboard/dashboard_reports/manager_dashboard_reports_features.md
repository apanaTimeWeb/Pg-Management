---
feature: "manager_dashboard_reports"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "ed9eccfcf4159bf83b29f5b180ddd9584b899ef7"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Reports — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

View existing report categories: Students, Occupancy, Attendance, Fees, Leave, Complaints, Mess and Inventory. Manager role only; not an authorization source or backend administration screen. Existing behavior is preserved. Backend service, database schema and job contracts are not supplied.

## 2. Screen Inventory & Component Responsibility Map

Main renders the report header and detailed-data placeholder, Categories renders existing category selection, Metrics renders original mock metrics; hook retains mock report data; manager_dashboard_reports_types retain OccupancyStats, FinancialStats and Defaulter.

Existing executable files:
- `manager_dashboard_reports_components/ManagerDashboardReportsMain.tsx`
- `manager_dashboard_reports_hooks/useManagerDashboardReports.ts`
- `manager_dashboard_reports_types/ManagerDashboardReportsTypes.ts`
- `manager_dashboard_reports_components/ManagerDashboardReportsCategories.tsx`
- `manager_dashboard_reports_components/ManagerDashboardReportsMetrics.tsx`

## 3. Navigation Contract & User Flows

Open Dashboard & Analytics → Reports: `/frontend_manager/manager_dashboard/dashboard_reports`. Legacy URLs use redirects.

## 4. API Contract & UI Data Requirements

Existing Metrics child uses the extracted hardcoded category metrics; existing hook uses local mock occupancy, financials and defaulters. No live API endpoint is established.

## 5. Query Key Registry & Server State

No TanStack Query registry established in the existing implementation; no query keys invented.

## 6. Mutation Inventory & Lifecycle Operations

Existing report UI and controls retained; export execution not verified.

## 7. Permissions and Role Rules

Existing role shell uses ManagerRequireManager. Server-side permission enforcement is NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

React local activeCategory; existing reports hook maintains local loading, occupancy, financials and defaulters.

## 9. Offline, Loading, Empty, and Error States

Existing view behavior retained; canonical loading/error coverage NOT_VERIFIED.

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

Mock metrics; report hook is not imported by current main; real report/export contracts missing; nonsemantic colors; standalone verification missing.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural paths and route entries migrated; full canonical checklist NOT_VERIFIED. See outstanding gaps; no compliance pass claimed.

## 20. Standalone Run, Mock & Test Harness

Host route: `/frontend_manager/manager_dashboard/dashboard_reports`. `npm run dev` in the repository. Standalone MSW/harness and host stubs not yet established; no standalone run claimed.

## 21. Module Portability & Host Integration Guide

Copy only after host dependencies are isolated and contracts/harness are verified. Register canonical route, align verified host contracts, run mocks and live checks; current source is not yet independently portable.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration only. Portability score NOT_VERIFIED; 8/8 not claimed. Existing feature source retained; test and release gates remain open.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 7; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx.
- Remaining suppression candidates: 0; UI token candidates: 3.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
