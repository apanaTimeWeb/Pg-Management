# Profile Account — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Existing mock personal account screen, security form, example sessions/history and local notification channel preferences. All four subviews share original local account shell; no independent security/session service workflow implemented here. Real auth is host infrastructure reserved for Batch 13. Settings remains separate; no invented account umbrella.

## 2. Screen Inventory & Component Responsibility Map

Main owns original state; Header, Navigation, PersonalInformation, Security, Sessions, NotificationPreferences extracted without changing JSX.

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_profile/profile_account; existing root and short alias; original default profile tab. Header links with tab=personal/security retain queries, original screen does not consume them. No new tab route or activation.

## 4. API Contract & UI Data Requirements

No service call in original profile. Actual ManagerAuth, ManagerSession, ManagerGuards, shared LoginAuth/LoginSession, first-login and forced-password modal remain separate and unchanged. No identity binding.

## 5. Query Key Registry & Server State

Local React state only; no server cache.

## 6. Mutation Inventory & Lifecycle Operations

Only channel toggle and tab updates. Original profile update, logout, password change/reset, session revocation, save preferences controls disconnected; no mutation introduced.

## 7. Permissions and Role Rules

Original role shell retained. Mock displayed identity is not actual authenticated manager, no authorization added.

## 8. State Ownership & Architecture Flow

Three channel defaults true/false/true and state survives original tab switches. Uncontrolled password fields mount/unmount as before. Original identity, read-only form, 2 mock device sessions and 3 login history rows unchanged.

## 9. Offline, Loading, Empty, and Error States

No existing route-specific error/loading files, no new states.

## 10. Security and PII Rules (Data Masking & Guards)

No new real identity, password storage, PII processing, session inspection or revocation. Existing sample values retained as mock display only. Actual auth behavior unchanged.

## 11. Accessibility Requirements (A11y)

Original markup, focus and colors preserved; accessibility/contrast not verified.

## 12. Background Tasks & Realtime Events

None introduced.

## 13. Feature Flags & Tenant Settings

No feature flags added.

## 14. Cache Invalidation & Consistency

Local state unchanged; no cache.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 5bd62894663e; revert batch; no data migration.

## 16. Test Coverage Map & Quality Gates

Static source reconstruction and import/tree checks; no typecheck/build/runtime.

## 17. Architecture Exceptions (ADRs)

Existing mock-only account views, local tabs and legacy theme classes retained; no approved compliance waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: live profile, profile update request, logout action in profile, password update/reset, real device sessions, revocation, login history and preference persistence. Query tabs ignored; property and identity mismatch potential. Existing auth and property host dependency defects outside scope.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical source ownership, separate settings domain, component ceilings and local type. Full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original hardcoded mock JSX retained. No invented fixture data or MSW.

## 21. Module Portability & Host Integration Guide

Role shell and React required; portability NOT_VERIFIED.

## 22. Deliverables & Version History (8/8 Portability Score)

Batch 12 structural migration; 8/8 portability NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 10; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): none.
- Remaining suppression candidates: 0; UI token candidates: 6.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
