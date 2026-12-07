---
feature: "superadmin_feature_flags_controls"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Feature controls — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Feature controls is part of the Superadmin role. Existing UI evidence: Feature flags; system version. Existing mock-driven feature state; actual flag mutation contract unverified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminFeatureFlagsControlsHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state and archive selection remain unchanged.
- This is a route presentation contract only. Other retained adapters and hooks require independent host dependency review; verified feature-flag entitlement, authorization and persistence contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `components/SuperadminFeatureFlagsControlsHeader.tsx`
- `components/SuperadminFeatureFlagsControlsTable.tsx`
- `components/SuperadminFeatureFlagsControlsToolbar.tsx`
- `components/SuperadminFeatureFlagsControlsMain.tsx`
- `config/superadmin_feature_flags_controls.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminFeatureFlagsControlsData.ts`
- `loading.tsx`
- `mocks/superadmin_feature_flags_controls_mock_owners.ts`
- `page.tsx`
- `types/superadmin_feature_flags_controls.types.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls`.

Observed capabilities: Feature flags; system version

- `components/SuperadminFeatureFlagsControlsHeader.tsx`
- `components/SuperadminFeatureFlagsControlsTable.tsx`
- `components/SuperadminFeatureFlagsControlsToolbar.tsx`
- `components/SuperadminFeatureFlagsControlsMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_feature_flags`. Canonical route: `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_feature_flags_controls.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminFeatureFlagsControlsData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Feature flags; system version. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing mock-driven feature state; actual flag mutation contract unverified.

## 7. Permissions and Role Rules

Role visibility is Superadmin. Browser checks are not server authorization. BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND: verify permissions for every operation.

## 8. State Ownership & Architecture Flow

Business artifacts physically reside in this capability folder. Existing React state, mock adapters and any legacy host dependencies are retained; state ownership and sibling firewall require a complete audit.

## 9. Offline, Loading, Empty, and Error States

Physical async route files: `error.tsx`, `loading.tsx`. NOT_VERIFIED: loading/empty/error/permission/offline/partial states and skeleton stability.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing mock-driven feature state; actual flag mutation contract unverified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_feature_flags_controls_mock_owners.ts`. Existing preview test: `tests/SuperadminFeatureFlagsControlsPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing mock-driven feature state; actual flag mutation contract unverified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminFeatureFlagsControlsPreviewHarness.tsx`. Regression test: `tests/SuperadminFeatureFlagsControlsPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/tests/SuperadminFeatureFlagsControlsPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation.  No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls`; register `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Residual Batch 10

Legacy owner entitlement table displays unavailable rather than random check states; hook projects existing owner identity and refuses unverified mutations. Global preview switches remain distinct local samples. Regression source authored, not executed.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `4e5979e0d69e6b7844aa7af2f7401fc9490fd069` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_FEATURE_FLAGS_CONTROLS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Feature flags; System version.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Flag identity, allowed rollout configuration, environment scope and enforcement.
- Added `api/superadmin_feature_flags_controls.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminFeatureFlagsControlsPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — preview architecture

Extracted owning child components `SuperadminFeatureFlagsControlsPreviewHeader.tsx`, `SuperadminFeatureFlagsControlsFlagsPanel.tsx`, `SuperadminFeatureFlagsControlsSystemVersionPanel.tsx` from `SuperadminFeatureFlagsControlsMain.tsx`. Existing preview markup, sample values, disabled operations, selector semantics and state ownership retained; only local child imports added. Added one regression case to existing preview harness test; not executed. No endpoint or host contract change.


## Closure A1 — legacy fixture type-check enablement

Removed legacy file-wide `@ts-nocheck` from capability-owned fixture literals, preserving data and export names. These inferred fixtures are not verified API DTOs. No compiler or runner executed; type-check results deferred.


## Closure A1 — canonical source naming

- Moved types/SuperadminFeatureFlagsControls.types.ts to types/superadmin_feature_flags_controls.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_feature_flags_controls.url_config.ts (blob 4e5979e0d69e6b7844aa7af2f7401fc9490fd069). Literal route destinations: `/frontend_superadmin/superadmin_feature_flags`, `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls`, `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls?view=workspace&tab=flags`, `/frontend_superadmin/superadmin_feature_flags/feature_flags_controls?view=workspace&tab=system`.
- Source tab selectors: `flags`, `system`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_feature_flags_controls.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 12; component files: 9; local mock sources: 1; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminFeatureFlagsControlsPreviewHarness.tsx (blob c7d5f238b82c6651002aa43bdf531ae057d031d7); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminFeatureFlagsControlsEntitlements.test.tsx, tests/SuperadminFeatureFlagsControlsPreviewHarness.test.tsx, tests/superadmin_feature_flags_controls.query_keys.test.ts, tests/superadmin_feature_flags_controls.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminFeatureFlagsControlsFlagsPanel.tsx`
- `components/SuperadminFeatureFlagsControlsHeader.tsx`
- `components/SuperadminFeatureFlagsControlsLegacyRecords.tsx`
- `components/SuperadminFeatureFlagsControlsMain.tsx`
- `components/SuperadminFeatureFlagsControlsPreviewHeader.tsx`
- `components/SuperadminFeatureFlagsControlsRouteHost.tsx`
- `components/SuperadminFeatureFlagsControlsSystemVersionPanel.tsx`
- `components/SuperadminFeatureFlagsControlsTable.tsx`
- `components/SuperadminFeatureFlagsControlsToolbar.tsx`

### Local source boundaries
- `api/superadmin_feature_flags_controls.query_keys.ts`
- `hooks/useSuperadminFeatureFlagsControlsData.ts`
- `types/superadmin_feature_flags_controls.types.ts`

### A3 targeted behavior and limitations

Existing unavailable-entitlement notification now carries a stable capability-local ID; no entitlement contract implemented. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

Toolbar and loading table use named radius/divider tokens. Two sticky-column shadow expressions remain pending a supported semantic shadow mapping.

A4 current business-source count: 12; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminFeatureFlagsControlsToolbar.tsx` — c41b362c624bdfa428438cc2b21b190776ece6f7
- `loading.tsx` — d2eef21c5e9acffa4e0958306f6b55bce3737c83

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Loading sticky columns use a named border rather than arbitrary variable box shadow. Geometry difference is limited to the 1px border; runtime visual equivalence unverified.

Candidate source/catalog blob evidence:
- `loading.tsx` — 695dd7eeeebc14796cfdfc25c10ffe444cdbb0ef

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
