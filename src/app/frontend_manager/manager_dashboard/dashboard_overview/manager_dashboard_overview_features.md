---
feature: "manager_dashboard_overview"
owner_role: "manager"
module_version: 1
manager_dashboard_overview_api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "ed9eccfcf4159bf83b29f5b180ddd9584b899ef7"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Overview — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

View property dashboard KPIs, operational alerts, quick actions, tasks, and attendance/meal indicators. Manager role only; not an authorization source or backend administration screen. Existing behavior is preserved. Backend service, database schema and job contracts are not supplied.

## 2. Screen Inventory & Component Responsibility Map

Main renders current dashboard; PrimaryMetrics contains the original four KPI cards extracted without changing calculations; Header, Activity, KitchenAlerts, MealAlerts, NoProperty, Performance, QuickActions, StatsGrid, SummaryCards and Tasks are retained existing manager_dashboard_overview_components. Hook aggregates selected-property data; type file defines dashboard return shape.

Existing executable files:
- `manager_dashboard_overview_components/ManagerDashboardOverviewActivity.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewHeader.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewKitchenAlerts.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewMain.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewMealAlerts.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewNoProperty.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewPerformance.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewQuickActions.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewStatsGrid.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewSummaryCards.tsx`
- `manager_dashboard_overview_components/ManagerDashboardOverviewTasks.tsx`
- `manager_dashboard_overview_hooks/useManagerDashboardOverview.ts`
- `manager_dashboard_overview_types/ManagerDashboardOverviewTypes.ts`
- `manager_dashboard_overview_components/ManagerDashboardOverviewPrimaryMetrics.tsx`

## 3. Navigation Contract & User Flows

Open Dashboard & Analytics → Overview: `/frontend_manager/manager_dashboard/dashboard_overview`. Legacy URLs use redirects.

## 4. API Contract & UI Data Requirements

Existing useManagerDashboard hook calls managerDashboard.getStats, stockRequests.getByProperty, mealsApi.getAllTodayStatuses, and attendanceApi.getTodayStatus.

## 5. Query Key Registry & Server State

No TanStack Query registry established in the existing implementation; no query keys invented.

## 6. Mutation Inventory & Lifecycle Operations

Existing hook exposes mark-present and announce-meal handlers; they are preserved, not reimplemented.

## 7. Permissions and Role Rules

Existing role shell uses ManagerRequireManager. Server-side permission enforcement is NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

React state/effects in existing hook; selected property supplied by ManagerPropertyContext.

## 9. Offline, Loading, Empty, and Error States

Existing route loading/error and dashboard no-property branch retained. Full state behavior NOT_VERIFIED.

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

Cross-role owner attendance and staff stock imports, manager_lib dependency, browser-backed data, raw colors, incomplete standalone contracts/tests.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural paths and route entries migrated; full canonical checklist NOT_VERIFIED. See outstanding gaps; no compliance pass claimed.

## 20. Standalone Run, Mock & Test Harness

Host route: `/frontend_manager/manager_dashboard/dashboard_overview`. `npm run dev` in the repository. Standalone MSW/harness and host stubs not yet established; no standalone run claimed.

## 21. Module Portability & Host Integration Guide

Copy only after host dependencies are isolated and contracts/harness are verified. Register canonical route, align verified host contracts, run mocks and live checks; current source is not yet independently portable.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration only. Portability score NOT_VERIFIED; 8/8 not claimed. Existing feature source retained; test and release gates remain open.


## E.02b — Dashboard data service ownership

`manager_dashboard_overview_api/ManagerDashboardOverviewApi.ts` is the unchanged existing dashboard statistics and demo-seeding service. The role aggregate still exposes the same `managerDashboard` object. Existing dashboard call sites, seeded data, financial calculations and `OwnerFinance` dependency are unchanged. The latter is a pre-existing cross-role firewall gap, not an approved infrastructure dependency. Full portability NOT_VERIFIED.


## E.02b.1 — Dashboard meal-alert service ownership

`manager_dashboard_overview_api/ManagerDashboardOverviewMealsApi.ts` now owns the unchanged meal-alert service because this overview contains its only observed direct method callers (`getAllTodayStatuses` and `announceMeal`) and direct type consumers. The aggregate retains identical `meals` and `managerMeals` object aliases. `getTodayMealStatus` and `markMealReady` remain exported even with no detected method callers. MEAL_STATUS and BROADCASTS writes, UTC date selection, status transitions, notification creation, and UI remain unchanged. Food and Broadcasts have no new source dependency. Shared data and aggregate coupling remain documented gaps; full portability NOT_VERIFIED.

## Major Batch 2 — local navigation
Quick-action and kitchen destinations read feature-owned route constants with identical values. Dashboard no longer imports Inventory URL configuration. Canonical API filenames adopted; no change to service methods.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 20; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_manager/manager_lib/manager_auth/ManagerSession.ts, src/app/frontend_owner/owner_lib/owner_api/OwnerAttendance.ts, src/app/frontend_owner/owner_lib/owner_api/OwnerFinance.ts, src/app/frontend_staff/staff_lib/staff_api/StaffStockRequests.ts, src/components/ui/LogoutModal.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/types/index.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 0; UI token candidates: 8.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
