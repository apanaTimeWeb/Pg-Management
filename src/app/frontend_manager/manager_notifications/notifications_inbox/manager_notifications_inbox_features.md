# Notifications Inbox — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Inbound notification inbox, local read/delete lifecycle, distinct from outbound notices. No new workflow, delivery or history route.

## 2. Screen Inventory & Component Responsibility Map

Header, Filters, List, Details extracted verbatim; Main owns filters, selection, helpers and handlers; hook owns local records.

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_notifications/notifications_inbox, original role URL redirect; short alias registered consistently. Query values forwarded.

## 4. API Contract & UI Data Requirements

No API consumed; Manager property context gates sample read. Owner inbox has separate immutable fixtures; StudentOperations.getNotifications returns empty array and student hook adds its own samples. No integration inferred.

## 5. Query Key Registry & Server State

Local React state only.

## 6. Mutation Inventory & Lifecycle Operations

Mark read, mark all read, delete, clear all, click-open read behavior, original confirmation and selection reset retained. List direct markAsRead callback intentionally unchanged.

## 7. Permissions and Role Rules

Existing manager shell only; no backend auth or new role.

## 8. State Ownership & Architecture Flow

Original five time-relative hook records and property timer retained. Ten unused static legacy records relocated without import; no activation. Original duplicate local NotificationType declaration consolidated to identical hook type and unused Notification interface retained.

## 9. Offline, Loading, Empty, and Error States

Original list empty and selection placeholders; loading flag not consumed. No new error route.

## 10. Security and PII Rules (Data Masking & Guards)

No new storage, personal data processing, permissions or network.

## 11. Accessibility Requirements (A11y)

Original markup/hover and color behavior preserved; keyboard and contrast audit pending.

## 12. Background Tasks & Realtime Events

Original 400ms timer retained. No push subscriptions or background fetch.

## 13. Feature Flags & Tenant Settings

No flags added.

## 14. Cache Invalidation & Consistency

Original property change replacement and local state mutations; no server cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 677eedd9c3c4; revert batch, no data migration.

## 16. Test Coverage Map & Quality Gates

Static reconstruction/import/tree check only.

## 17. Architecture Exceptions (ADRs)

Original local demo, legacy raw colors and duplicate-shape interface retained; no approved waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: live delivery, persistence, take action and extra filter button. Type dropdown omits some supported manager_notifications_inbox_types; list direct markAsRead receives event but hook ignores it, propagation behavior retained. Unused handleMarkAsRead remains. Selected object is snapshot. No timer cleanup.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical hierarchy and component ceilings; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Five active sample records and ten inactive legacy records unchanged; no invented MSW.

## 21. Module Portability & Host Integration Guide

Existing manager shell and property context; portability NOT_VERIFIED.

## 22. Deliverables & Version History (8/8 Portability Score)

Batch 11 structural migration, 8/8 portability NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 10; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx.
- Remaining suppression candidates: 0; UI token candidates: 4.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
