# visitors_register — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Routed visitor register uses property-selected delayed mock records and local Request/Approved/Inside/Exit state. The legacy list and KPI use a separate lower-case status/type contract and remain inactive. The existing add modal closes and alerts without adding a record; history is a placeholder, URL filters are not consumed. Shared stored visitor API is retained untouched and is not activated by this migration.

## 2. Screen Inventory & Component Responsibility Map

- `manager_visitors_register_components/ManagerVisitorsRegisterHeader.tsx`
- `manager_visitors_register_components/ManagerVisitorsRegisterList.tsx`
- `manager_visitors_register_components/ManagerVisitorsRegisterDetails.tsx`
- `manager_visitors_register_components/ManagerVisitorsRegisterHistory.tsx`
- `manager_visitors_register_components/ManagerVisitorsRegisterAddModal.tsx`
- `manager_visitors_register_components/ManagerVisitorsRegisterMain.tsx`
- `manager_visitors_register_components/manager_visitors_register_views/ManagerVisitorsRegisterLegacyList.tsx`
- `manager_visitors_register_hooks/useManagerVisitorsRegister.ts`
- `page.tsx`
- `manager_visitors_register_components/manager_visitors_register_views/ManagerVisitorsRegisterKPIs.tsx`
- `manager_visitors_register_types/ManagerVisitorsRegisterLegacyTypes.ts`
- `error.tsx`
- `loading.tsx`
- `manager_visitors_register_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_visitors/visitors_register. Legacy /manager/visitors and previous domain root preserved by redirects; existing query values forwarded.

## 4. API Contract & UI Data Requirements

Routed visitor register uses property-selected delayed mock records and local Request/Approved/Inside/Exit state. The legacy list and KPI use a separate lower-case status/type contract and remain inactive. The existing add modal closes and alerts without adding a record; history is a placeholder, URL filters are not consumed. Shared stored visitor API is retained untouched and is not activated by this migration.

## 5. Query Key Registry & Server State

Local React state; no verified server-query registry.

## 6. Mutation Inventory & Lifecycle Operations

Routed visitor register uses property-selected delayed mock records and local Request/Approved/Inside/Exit state. The legacy list and KPI use a separate lower-case status/type contract and remain inactive. The existing add modal closes and alerts without adding a record; history is a placeholder, URL filters are not consumed. Shared stored visitor API is retained untouched and is not activated by this migration.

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

Routed visitor register uses property-selected delayed mock records and local Request/Approved/Inside/Exit state. The legacy list and KPI use a separate lower-case status/type contract and remain inactive. The existing add modal closes and alerts without adding a record; history is a placeholder, URL filters are not consumed. Shared stored visitor API is retained untouched and is not activated by this migration.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical submodule folders and documentation; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Existing fixture/service paths preserved; no fabricated MSW or harness.

## 21. Module Portability & Host Integration Guide

Existing manager host/property/session/API dependencies; portability unverified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; portability NOT_VERIFIED.


## E.02c.2 — Stored visitor service ownership

`manager_manager_visitors_register_api/ManagerVisitorsRegisterApi.ts` now owns the original `listVisitors` and `updateVisitorStatus` arrow functions. The existing `managerOperationsApi` object imports them without wrappers and preserves the same keys/order. No direct method caller was detected among the current aggregate consumers. The routed mock hook and its separate same-named local status updater remain unchanged and disconnected. Preserve empty-property return, seed condition and both original seeds, storage fallback/read versus write key distinction, deletion filtering, descending timestamp order, lowercase statuses, actor and conditional check-in/out timestamp updates. No route or API activation, no new persistence or visitor/gate merging. Aggregate coupling remains unresolved; full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 16; physical page entries: page.tsx.
- Local regression files: manager_visitors_register_tests/ManagerVisitorsRegisterApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 2; UI token candidates: 8.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Type-only imports, null-normalized selection and typed visitor update patch; original timestamp and actor behavior retained.
