# gate_logs_register — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

The original routed page is a sample records screen; it stays routed. The separate service-backed Gate Logs Main, form, table, hook and schema remain unmounted, preserving pagination, student ID, entry/exit and late flag, form reset, existing API calls and all timestamps. No new write path, device integration or visitor-service coupling.

## 2. Screen Inventory & Component Responsibility Map

- `manager_gate_logs_register_components/ManagerGateLogsRegisterMain.tsx`
- `manager_gate_logs_register_components/ManagerGateLogsRegisterForm.tsx`
- `manager_gate_logs_register_components/ManagerGateLogsRegisterTable.tsx`
- `manager_gate_logs_register_hooks/useManagerGateLogsRegister.ts`
- `manager_gate_logs_register_components/manager_gate_logs_register_views/ManagerGateLogsRegisterLegacyPage.tsx`
- `manager_gate_logs_register_types/ManagerGateLogsRegisterTypes.ts`
- `error.tsx`
- `loading.tsx`
- `page.tsx`
- `manager_gate_logs_register_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_gate_logs/gate_logs_register. Legacy /manager/gate-logs and previous domain root preserved by redirects; existing query values forwarded.

## 4. API Contract & UI Data Requirements

The original routed page is a sample records screen; it stays routed. The separate service-backed Gate Logs Main, form, table, hook and schema remain unmounted, preserving pagination, student ID, entry/exit and late flag, form reset, existing API calls and all timestamps. No new write path, device integration or visitor-service coupling.

## 5. Query Key Registry & Server State

Local React state; no verified server-query registry.

## 6. Mutation Inventory & Lifecycle Operations

The original routed page is a sample records screen; it stays routed. The separate service-backed Gate Logs Main, form, table, hook and schema remain unmounted, preserving pagination, student ID, entry/exit and late flag, form reset, existing API calls and all timestamps. No new write path, device integration or visitor-service coupling.

## 7. Permissions and Role Rules

Existing manager role shell and property context; no verified server authorization.

## 8. State Ownership & Architecture Flow

Original state, record expressions and handlers preserved; presentational JSX extracted where required.

## 9. Offline, Loading, Empty, and Error States

Original loading, empty, error and sample behavior retained; runtime audit pending.

## 10. Security and PII Rules (Data Masking & Guards)

No new storage, disclosure or logging. Existing names, phones and identity fields are sensitive; backend scope unverified.

## 11. Accessibility Requirements (A11y)

Original markup preserved; focus, keyboard, contrast, reduced motion and responsive testing not performed.

## 12. Background Tasks & Realtime Events

No verified realtime, device or background contract.

## 13. Feature Flags & Tenant Settings

No new flags or settings.

## 14. Cache Invalidation & Consistency

Original local updates and gate re-read retained; no new server cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline c3aa1d6c3329. Revert batch to roll back; no data migration.

## 16. Test Coverage Map & Quality Gates

Static relocation verification planned; runtime, typecheck, lint and build not executed.

## 17. Architecture Exceptions (ADRs)

Existing host dependencies are retained gaps, not approved waivers.

## 18. Known Contract Gaps & Bug Log

The original routed page is a sample records screen; it stays routed. The separate service-backed Gate Logs Main, form, table, hook and schema remain unmounted, preserving pagination, student ID, entry/exit and late flag, form reset, existing API calls and all timestamps. No new write path, device integration or visitor-service coupling.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical submodule folders and documentation; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Existing fixture/service paths preserved; no fabricated MSW or harness.

## 21. Module Portability & Host Integration Guide

Existing manager host/property/session/API dependencies; portability unverified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; portability NOT_VERIFIED.


## E.02c.1 — Gate Logs implementation ownership

`manager_manager_gate_logs_register_api/ManagerGateLogsRegisterApi.ts` now owns the original listGateLogs and addGateLog arrow functions. Existing managerOperationsApi object imports these exact implementations and exposes the same properties in the same order. No caller or inactive route activation, storage key, filter, sorting, actor, timestamp or ID generation changes. Aggregate coupling remains a documented gap; no new direct consumer, facade or duplicate implementation. Full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 12; physical page entries: page.tsx.
- Local regression files: manager_gate_logs_register_tests/ManagerGateLogsRegisterApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/components/ui/Pagination.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 0; UI token candidates: 4.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
