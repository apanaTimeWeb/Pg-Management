---
feature: "superadmin_users_directory"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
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


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `388e16f3d8b4f70ff8169eefa7620f826a1a058c` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_USERS_DIRECTORY_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: All users; Students; Managers; Cooks; Pending verification; Suspended users.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): User identity, role-based field masking, status/permission policy and export scope.
- Added `api/superadmin_users_directory.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminUsersDirectoryPreviewHarness.tsx`: local ACTIVE_RECORDS / EMPTY_DATA switch now uses capability-owned mocks/scenarios registry; NOT MSW. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminUsersDirectory.types.ts to types/superadmin_users_directory.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_users_directory.url_config.ts (blob 388e16f3d8b4f70ff8169eefa7620f826a1a058c). Literal route destinations: `/frontend_superadmin/superadmin_users`, `/frontend_superadmin/superadmin_users/users_directory`, `/frontend_superadmin/superadmin_users?tab=students`, `/frontend_superadmin/superadmin_users?tab=managers`, `/frontend_superadmin/superadmin_users?tab=cooks`, `/frontend_superadmin/superadmin_users?tab=pending`, `/frontend_superadmin/superadmin_users?tab=suspended`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=all`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=students`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=managers`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=cooks`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=pending`, `/frontend_superadmin/superadmin_users/users_directory?view=workspace&tab=suspended`.
- Source tab selectors: `all`, `students`, `managers`, `cooks`, `pending`, `suspended`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_users_directory.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 8; component files: 4; local mock sources: 2; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminUsersDirectoryPreviewHarness.tsx (blob 26ec0ee16e7ca601938d69aeda27167979d2517c); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminUsersDirectoryFilter.test.ts, tests/SuperadminUsersDirectoryPreviewHarness.test.tsx, tests/superadmin_users_directory.query_keys.test.ts, tests/superadmin_users_directory.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminUsersDirectoryDetail.tsx`
- `components/SuperadminUsersDirectoryLegacyRecords.tsx`
- `components/SuperadminUsersDirectoryMain.tsx`
- `components/SuperadminUsersDirectoryTable.tsx`

### Local source boundaries
- `api/superadmin_users_directory.query_keys.ts`
- `hooks/useSuperadminUsersDirectorySelection.ts`
- `types/superadmin_users_directory.types.ts`
- `utils/SuperadminUsersDirectoryFilter.ts`

## Closure A4 — residual source checkpoint

User list visually redacts phones while maintaining original source records, search and selected sample detail; local utility and regression source added, larger view target. Server masking/permissions and remaining list paths are not verified.

A4 current business-source count: 9; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminUsersDirectoryTable.tsx` — 4be8a3c5edeb4afe7dbcc3860008db7fe17c7b19
- `tests/SuperadminUsersDirectoryPreviewHarness.test.tsx` — e3e9122b1bfda149da87a0a72f50d4220536756d
- `utils/superadmin_users_directory_contact.utils.ts` — b35819563c309810cc660e46742cd6a516734fb1

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.
