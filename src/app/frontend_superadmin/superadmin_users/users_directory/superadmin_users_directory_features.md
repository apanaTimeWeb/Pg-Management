---
feature: "superadmin_users_directory"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "ad9846561a2d0f7e7cd2b1fecd65b7f9992562a1"
documentation_status: "partial-structural-inventory"
portability_score: "NOT_VERIFIED/8"
---

# Identity management — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Identity management is part of the Superadmin role. Existing UI evidence: Residents; managers; cooks; verification queue; restricted accounts; user profile. Existing user status/role filters; authoritative identity and permission API unverified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Route page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; it passes the first tab value as an explicit optional string. Existing workspace/archive selection is unchanged.
- `SuperadminUsersDirectoryHostInput` in `contracts/host-stubs.d.ts` is the workspace and preview input. Existing view selection, default all-user fixture filter, debounced search and detail selection reset remain local. No Next navigation hook is required inside the workspace/harness.
- React, lucide-react and Next.js (page only for routing) retain their package types. Host CSS tokens remain the theme contract. Fixtures are not authoritative user records; verified user API, tenant scope, mutations and authorization remain CONTRACT_MISSING.

### Physical source inventory
- `components/SuperadminUsersDirectoryMain.tsx`
- `config/superadmin_users_directory.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_users/users_directory`.

Observed capabilities: Residents; managers; cooks; verification queue; restricted accounts; user profile

- `components/SuperadminUsersDirectoryMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_users`. Canonical route: `/frontend_superadmin/superadmin_users/users_directory`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_users_directory.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Residents; managers; cooks; verification queue; restricted accounts; user profile. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing user status/role filters; authoritative identity and permission API unverified.

## 7. Permissions and Role Rules

Role visibility is Superadmin. Browser checks are not server authorization. BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND: verify permissions for every operation.

## 8. State Ownership & Architecture Flow

Business artifacts physically reside in this capability folder. Existing React state, mock adapters and any legacy host dependencies are retained; state ownership and sibling firewall require a complete audit.

## 9. Offline, Loading, Empty, and Error States

Physical async route files: none in the original source. NOT_VERIFIED: loading/empty/error/permission/offline/partial states and skeleton stability.

## 10. Security and PII Rules (Data Masking & Guards)

P0: existing browser-based authentication and/or local mock business data do not establish production security. No production secrets, PII persistence or unsafe authorization assumptions may be introduced. Masking and tenant isolation remain unverified.

## 11. Accessibility Requirements (A11y)

NOT_VERIFIED: keyboard navigation, labels, focus restore, contrast, reduced motion, responsive reflow and WCAG 2.2 AA. Verify against the actual screen.

## 12. Background Tasks & Realtime Events

CONTRACT_MISSING where background jobs or realtime operations are applicable; no event topics, polling cadence or server job endpoints are asserted.

## 13. Feature Flags & Tenant Settings

NOT_VERIFIED: tenant settings and flag consumption. Do not infer entitlement behavior from UI labels.

## 14. Cache Invalidation & Consistency

NOT_VERIFIED: mutation reconciliation, query invalidation and tenant/logout cache isolation. No production cache behavior is claimed.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing user status/role filters; authoritative identity and permission API unverified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminUsersDirectoryPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing user status/role filters; authoritative identity and permission API unverified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminUsersDirectoryPreviewHarness.tsx`. Regression test: `tests/SuperadminUsersDirectoryPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_users/users_directory/tests/SuperadminUsersDirectoryPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; Route selection is injected through the typed host input; no navigation mock is needed.  No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_users/users_directory`; register `/frontend_superadmin/superadmin_users/users_directory`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Phase 3 Batch 1 — presentation and preview contract repair

The module-owned host input now accepts optional readonly records of the existing SuperadminUsersDirectoryRecord type. Explicit empty arrays do not fall back to samples. Selection is reconciled by ID and current view, clearing on missing record/view change. The existing default fixture, debounced search and no-live-mutation policy remain. This is a presentation port, not a production API. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 3 Batch 2 — standalone preview repair

Harness now selects ACTIVE_RECORDS (existing input/default fixture) or EMPTY_DATA (explicit empty user records). Changing scenario resets selection without implying authentication or live data.

The preview's reachable literal repository import closure was statically inspected. No external repository source import remains in that closure. Tests authored, execution DEFERRED_TO_HOST_RUNTIME. Full folder portability, transport parity and host runtime integration remain unverified.
