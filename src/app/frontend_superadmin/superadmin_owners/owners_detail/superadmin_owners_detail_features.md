---
feature: "superadmin_owners_detail"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Owner detail / 360 view — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Owner detail / 360 view is part of the Superadmin role. Existing UI evidence: Owner profile, usage and lists; password reset request, status controls and notes.. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Dynamic route page receives `params: Promise<{ id: string }>`. The resolved ID is passed to `SuperadminOwnersDetailWorkspace` via the actual `SuperadminOwnersDetailHostInput` contract in `contracts/host-stubs.d.ts`.
- Both route host and standalone preview use the same workspace. The ID is a fixture selector, not authorization. Unknown IDs remain fail-closed and changing IDs remounts the workspace to prevent carrying notices or dialogs between identities. No Next navigation hook or sibling business import is required by this workspace. The real owner identity, usage, note, reset and status mutation services remain CONTRACT_MISSING; theme tokens are host CSS.

### Physical source inventory
- `[id]/loading.tsx`
- `[id]/page.tsx`
- `components/SuperadminOwnersDetailHeader.tsx`
- `components/SuperadminOwnersDetailMain.tsx`
- `components/SuperadminOwnersDetailSidebar.tsx`
- `hooks/useSuperadminOwnersDetailActions.ts`
- `hooks/useSuperadminOwnersDetailData.ts`
- `mocks/superadmin_owners_detail_mock_dashboard_stats.ts`
- `mocks/superadmin_owners_detail_mock_owners.ts`
- `mocks/superadmin_owners_detail_mock_plans.ts`
- `mocks/superadmin_owners_detail_mock_requests.ts`
- `mocks/superadmin_owners_detail_mock_tickets.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_owners/owners_detail/[id]`.

Observed capabilities: Owner profile, usage and lists; password reset request, status controls and notes.

- `components/SuperadminOwnersDetailHeader.tsx`
- `components/SuperadminOwnersDetailMain.tsx`
- `components/SuperadminOwnersDetailSidebar.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_owners`. Canonical route: `/frontend_superadmin/superadmin_owners/owners_detail/[id]`. Existing query parameters are preserved on domain redirects. Legacy /superadmin_owners/:id maps to the detail route through a fallback rewrite.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_owners_detail.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminOwnersDetailActions.ts`, `hooks/useSuperadminOwnersDetailData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Owner profile, usage and lists; password reset request, status controls and notes.. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract.

## 7. Permissions and Role Rules

Role visibility is Superadmin. Browser checks are not server authorization. BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND: verify permissions for every operation.

## 8. State Ownership & Architecture Flow

Business artifacts physically reside in this capability folder. Existing React state, mock adapters and any legacy host dependencies are retained; state ownership and sibling firewall require a complete audit.

## 9. Offline, Loading, Empty, and Error States

Physical async route files: `[id]/loading.tsx`. NOT_VERIFIED: loading/empty/error/permission/offline/partial states and skeleton stability.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_owners_detail_mock_dashboard_stats.ts`, `mocks/superadmin_owners_detail_mock_owners.ts`, `mocks/superadmin_owners_detail_mock_plans.ts`, `mocks/superadmin_owners_detail_mock_requests.ts`, `mocks/superadmin_owners_detail_mock_tickets.ts`. Existing preview test: `tests/SuperadminOwnersDetailPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminOwnersDetailPreviewHarness.tsx`. Regression test: `tests/SuperadminOwnersDetailPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_owners/owners_detail/tests/SuperadminOwnersDetailPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; The preview supplies the owner ID explicitly and renders the extracted client workspace. Exact fixture ID 2 and unmatched ID are covered. View types are local, not server DTOs. The shared base entity type remains a host type dependency. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_owners/owners_detail`; register `/frontend_superadmin/superadmin_owners/owners_detail/[id]`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Phase 2 checkpoint
Owner detail now uses local types and exact fixture identity; unknown IDs return not-found instead of a different owner. Cross-role mutation adapter removed; reset/status/note actions unavailable pending authorized contract. Source-derived preview only; no live account service.
See role qualification matrix; G4/G5 and runtime not verified.


## Phase 3 Batch 2 — standalone preview repair

The exact existing BaseEntity structural fields are represented in a capability-local presentation type. The existing fixture is checked with satisfies readonly OwnerProfile[] rather than ts-nocheck. The actual Next route injects its existing Back to owners Link and the preview falls back to a native anchor with the same centralized href. No identity/authorization behavior is inferred.

The preview's reachable literal repository import closure was statically inspected. No external repository source import remains in that closure. Tests authored, execution DEFERRED_TO_HOST_RUNTIME. Full folder portability, transport parity and host runtime integration remain unverified.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `3abb18c6696a81185d58f9727b9917765009fc3b` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_OWNERS_DETAIL_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Owner identity, identity-specific permission scope and resource fields.
- Added `api/superadmin_owners_detail.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminOwnersDetailPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — legacy fixture type-check enablement

Removed legacy file-wide `@ts-nocheck` from capability-owned fixture literals, preserving data and export names. These inferred fixtures are not verified API DTOs. Restored the archived dashboard fixture's undefined request/audit references using existing local request data and an exact source-backed audit sample copied into this capability (Strict WET); authored one local fixture regression case. No sibling runtime import. No compiler or runner executed; type-check results deferred.


## Closure A1 — canonical source naming

- Moved types/SuperadminOwnersDetail.types.ts to types/superadmin_owners_detail.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: [id]/page.tsx; error fallback: [id]/error.tsx; config: config/superadmin_owners_detail.url_config.ts (blob 3abb18c6696a81185d58f9727b9917765009fc3b). Literal route destinations: `/frontend_superadmin/superadmin_owners/owners_detail/[id]`, `/frontend_superadmin/superadmin_owners`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_owners_detail.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 9; component files: 5; local mock sources: 6; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminOwnersDetailPreviewHarness.tsx (blob f6f3f4a759cf98c3914860f54b093690bdd11fd1); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (5, all NOT_RUN): tests/SuperadminOwnersDetailArchivedDashboardFixture.test.ts, tests/SuperadminOwnersDetailIdentity.test.tsx, tests/SuperadminOwnersDetailPreviewHarness.test.tsx, tests/superadmin_owners_detail.query_keys.test.ts, tests/superadmin_owners_detail.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminOwnersDetailHeader.tsx`
- `components/SuperadminOwnersDetailMain.tsx`
- `components/SuperadminOwnersDetailResetPreviewDialog.tsx`
- `components/SuperadminOwnersDetailSidebar.tsx`
- `components/SuperadminOwnersDetailWorkspace.tsx`

### Local source boundaries
- `api/superadmin_owners_detail.query_keys.ts`
- `hooks/useSuperadminOwnersDetailActions.ts`
- `hooks/useSuperadminOwnersDetailData.ts`
- `types/superadmin_owners_detail.types.ts`

### A3 targeted behavior and limitations

Added interaction regression source covering the A2 native password-reset preview dialog, cancellation, focus restoration and unavailable confirmation. No credentials collected or actual password reset enabled. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

Owner-header badges use rounded-full; the host color mapping and existing detail behavior are retained.

A4 current business-source count: 9; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminOwnersDetailHeader.tsx` — 9edc94b9d16ef615dd0bb52450442c27f0389b67

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Unsaved note text survives the existing unavailable save path; dirty-only unload protection and explicit clear action added. Status control focus ring restored. Host navigation and note authority not verified.

Candidate source/catalog blob evidence:
- `components/SuperadminOwnersDetailSidebar.tsx` — a8b8cc8d63d45d08b205a5da8a8f146842b14972
- `locales/superadmin_owners_detail_en.json` — 0c5b78b0deec2879ad367d2794734f9bde31b21b
- `locales/superadmin_owners_detail_hi.json` — de7234f8d690bd7aa2b4580e9b0534ebbc7a9b2b
- `tests/SuperadminOwnersDetailPreviewHarness.test.tsx` — db7e1f6c07f99875183148c24f523f88d0dd478c

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
