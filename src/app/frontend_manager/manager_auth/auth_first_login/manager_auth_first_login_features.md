# ManagerAuthFirstLogin — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Existing first-login password change screen only; same authentication lifecycle as login. Separate forced-change modal remains host-owned pending closure.

## 2. Screen Inventory & Component Responsibility Map

Main retains all local state, router and submission logic; Form and Hero exact JSX extracted. Existing role route mounts Main directly.

## 3. Navigation Contract & User Flows

Existing /frontend_manager/manager_first_login page and /manager/first-login references retained. No new redirect, rewrite or page under manager_auth. Existing guard pathname predicates and proxy preserved exactly.

## 4. API Contract & UI Data Requirements

ManagerSession.getSession, ManagerApi.changePassword, mutate session.mustChangePassword then setSession; existing router push unchanged.

## 5. Query Key Registry & Server State

Local React state; no server query/cache introduced.

## 6. Mutation Inventory & Lifecycle Operations

Original preventDefault, reset, missing-session early return, changePassword and session flag/write sequence. No validation added.

## 7. Permissions and Role Rules

Existing role check, shared guard, role root layout and public-path predicates unchanged.

## 8. State Ownership & Architecture Flow

Original state initializers and show-password control retained; no new state or effect. Form receives exact handlers and values.

## 9. Offline, Loading, Empty, and Error States

Existing error text, loading button and route error/loading files unchanged.

## 10. Security and PII Rules (Data Masking & Guards)

No new credentials, authentication behavior, storage writes, logs or authorization. Existing demo behavior retained as requested; no production-readiness claim.

## 11. Accessibility Requirements (A11y)

Original markup and theme retained; keyboard, accessibility and contrast unverified.

## 12. Background Tasks & Realtime Events

No new background task.

## 13. Feature Flags & Tenant Settings

No flags added.

## 14. Cache Invalidation & Consistency

No cache change.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 9cd990efddd8; revert batch, no storage migration.

## 16. Test Coverage Map & Quality Gates

Static source reconstruction and import/tree checks only; no runtime/typecheck/build.

## 17. Architecture Exceptions (ADRs)

Source ownership canonical; old route entries remain because guard/proxy path checks are not reconciled. No approved waiver. Shared-service and route closure NOT_VERIFIED.

## 18. Known Contract Gaps & Bug Log

Missing-session return leaves loading true; no min-length or confirmation validation in this screen, separate forced-change modal has distinct checks. Legacy route mismatch and missing OwnerFood dependency retained.

## 19. Rule Compliance Checklist (35+ Verification Items)

Component ceilings and source ownership achieved; full route and rule compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

No new fixtures, identities, MSW or test harness.

## 21. Module Portability & Host Integration Guide

Existing ManagerApi, ManagerSession, role shell, homepage CSS, ThemeToggle; portability NOT_VERIFIED.

## 22. Deliverables & Version History (8/8 Portability Score)

Batch 13 structural migration; 8/8 portability NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 4; physical page entries: none; no route invented.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_manager/manager_lib/manager_auth/ManagerSession.ts, src/app/homepage.css, src/components/ui/ThemeToggle.tsx.
- Remaining suppression candidates: 0; UI token candidates: 3.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
