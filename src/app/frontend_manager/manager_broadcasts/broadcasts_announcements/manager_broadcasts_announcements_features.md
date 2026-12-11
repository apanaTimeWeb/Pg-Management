# Broadcast Announcements — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Outbound notice composer and live preview/history of local broadcast records. Distinct from inbound notifications lifecycle, separate domain. Wizard steps and preview are one capability; no separate action modules.

## 2. Screen Inventory & Component Responsibility Map

Header, Progress, Create, Audience, Review, Actions and Preview extracted verbatim; Main owns state/handlers. Hook owns local broadcast records.

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_broadcasts/broadcasts_announcements; original short and role routes redirect with query values. Create → Audience → Review → Publish unchanged. No new history route.

## 4. API Contract & UI Data Requirements

No consumed API. Existing managerOperations.listBroadcasts/createBroadcast use BROADCASTS, different audience values; ManagerMeals announces via BROADCASTS; StudentOperations reads spg_broadcasts; Owner notices use spg_notices and simulated spg_broadcast_history. None connected or changed.

## 5. Query Key Registry & Server State

Local React state only; no server cache.

## 6. Mutation Inventory & Lifecycle Operations

Original B-Date.now ID, UTC date, locale time, type mapping and prepend; Critical Policy sets scheduled, others active. Reset fields and alert unchanged. Existing status/delete hook methods inactive in routed UI.

## 7. Permissions and Role Rules

Critical Policy approval wording retained, no approval dispatch or verified backend permissions.

## 8. State Ownership & Architecture Flow

Original wizard state and mock property effect with 400ms delay, 3 records and local handlers. No new persistence.

## 9. Offline, Loading, Empty, and Error States

Original empty preview and moved route loading/error; loading flag not rendered by active screen.

## 10. Security and PII Rules (Data Masking & Guards)

No new delivery, storage, external provider, PII processing or authorization.

## 11. Accessibility Requirements (A11y)

Original markup retained; accessibility/contrast/keyboard/motion pending.

## 12. Background Tasks & Realtime Events

Original timer retained; no scheduling or push transport.

## 13. Feature Flags & Tenant Settings

No new flags.

## 14. Cache Invalidation & Consistency

Original local state replacement on property selection; no new cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 677eedd9c3c4; revert batch, no storage migration.

## 16. Test Coverage Map & Quality Gates

Static reconstruction and import/tree verification; build/runtime not run.

## 17. Architecture Exceptions (ADRs)

Retained local mock hook and exact visual classes; not certified portable.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: recipient selection, push/in-app delivery, actual approval, persistent history. Selected Students type not exposed by UI; UI audience differs from BroadcastMessage target union, original cast retained. Preview includes scheduled/completed records. Existing alerts are simulated.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical hierarchy, separate domains, local manager_broadcasts_announcements_types, component ceiling; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original three delayed hook mock records retained; no invented fixtures/MSW.

## 21. Module Portability & Host Integration Guide

Existing property context and manager shell; portability not verified.

## 22. Deliverables & Version History (8/8 Portability Score)

Batch 11 structural migration; 8/8 portability NOT_VERIFIED.


## E.02b.1 current service location

The existing meal announcement writer is now at `manager_dashboard/dashboard_overview/api/ManagerMeals.ts`, byte-identical, still writing BROADCASTS in the same way. This screen has no new dependency on Dashboard or new activation; shared storage behavior unchanged.


## E.02c.2 — Stored broadcast service ownership

`manager_manager_broadcasts_announcements_api/ManagerBroadcastsAnnouncementsApi.ts` owns the original `listBroadcasts` and `createBroadcast` arrow functions, still exposed through the unchanged aggregate object shape/order. No actual method caller was detected among aggregate consumers. Local mock publishing and hook methods remain disconnected. Preserve property/deletion filters, descending timestamp sort, audience/targetFloor fields, ID/timestamp/actor generation and insertion semantics; no new delivery or approval path. Dashboard meal broadcasts and Student/Owner storage contracts remain unchanged. No sibling feature imports or duplicate implementation. Aggregate coupling remains unresolved; full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 16; physical page entries: page.tsx.
- Local regression files: manager_broadcasts_announcements_tests/ManagerBroadcastsAnnouncementsApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 1; UI token candidates: 8.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Existing audience union includes both current wizard choices and legacy mock destinations; date remains UTC. Local publishing not activated as persistence.
