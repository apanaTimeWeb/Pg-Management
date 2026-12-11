# Settings Configuration — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Existing Settings route is generic empty-record screen. Inactive richer draft contains profile, property rule and event notification examples. No persisted settings entity or independent property-rule lifecycle verified here. Keep separate from Profile; retain inactive composition and identify property rules as independent ownership candidate only if real workflow exists.

## 2. Screen Inventory & Component Responsibility Map

Original active page moved to Main exactly except symbol rename. Inactive Draft decomposed into ProfileFields, PropertyRules, NotificationPreferences and Save; hook preserved.

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_settings/settings_configuration; original role path and short alias. No new sidebar entry or route for draft, no inactive activation.

## 4. API Contract & UI Data Requirements

Active screen no services. Inactive hook reads useManagerSession and useManagerPropertyContext. No save API, no property rules storage, no actual notifications. Shared session/property services unchanged.

## 5. Query Key Registry & Server State

Local React state only; no query registry.

## 6. Mutation Inventory & Lifecycle Operations

Active search input updates local state only. Add Record and Filters disconnected. Inactive form changes local fields and Save displays original alert; no persistence.

## 7. Permissions and Role Rules

No new permission or auth contract. Existing manager role guard unchanged.

## 8. State Ownership & Architecture Flow

Inactive gate time 22:00, visitors true, event notifications true/true/false; original 400ms loading effect and session user field expressions retained. Profile form uncontrolled; email disabled with user.id fallback as originally written.

## 9. Offline, Loading, Empty, and Error States

Active empty placeholder and inactive loading text preserved.

## 10. Security and PII Rules (Data Masking & Guards)

No new storage, logs, identity mapping or permission changes.

## 11. Accessibility Requirements (A11y)

Original JSX including gradient and control styling retained; accessibility and contrast unverified.

## 12. Background Tasks & Realtime Events

Original timer retained, no scheduling or events.

## 13. Feature Flags & Tenant Settings

No flags added.

## 14. Cache Invalidation & Consistency

No server cache or new refresh semantics.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 5bd62894663e; revert batch, no data migration.

## 16. Test Coverage Map & Quality Gates

Static source reconstruction/import/tree checks only; no runtime/build.

## 17. Architecture Exceptions (ADRs)

Retained inactive mixed draft with overlapping profile and event preferences; no independent route or real entity lifecycle, do not merge with live Profile toggles. Independent property rule ownership requires real contracts, not invented persistence.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: records, filters, add action, settings storage, gate/visitor enforcement, notification delivery/persistence. Inactive email field uses user.id rather than email. Property context loading and transitive OwnerFood dependency pre-existing. No silent repair.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders, route and docs; full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original placeholder and inactive defaults retained. No fabricated records or MSW.

## 21. Module Portability & Host Integration Guide

Existing manager role session and property context required for inactive draft. Portability NOT_VERIFIED.

## 22. Deliverables & Version History (8/8 Portability Score)

Batch 12 structural migration; 8/8 portability NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 10; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/lib/types/index.ts.
- Remaining suppression candidates: 0; UI token candidates: 5.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
