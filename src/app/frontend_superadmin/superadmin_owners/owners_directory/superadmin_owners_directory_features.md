---
feature: "superadmin_owners_directory"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Owner administration — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Owner administration is part of the Superadmin role. Existing UI evidence: Owner directory; approvals; create owner; role permissions; owner detail. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminOwnersDirectoryHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state and archive selection remain unchanged.
- Route presentation contract only. Retained legacy Owner request adapter and its cross-role Owner consumer remain a dependency and persistence finding; verified owner provisioning, authorization and tenant contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `api/superadmin_owners_directory.api.ts`
- `components/SuperadminOwnersDirectoryFilters.tsx`
- `components/SuperadminOwnersDirectoryTable.tsx`
- `components/SuperadminOwnersDirectoryMain.tsx`
- `config/superadmin_owners_directory.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminOwnersDirectoryData.ts`
- `loading.tsx`
- `mocks/superadmin_owners_directory_mock_owners.ts`
- `mocks/superadmin_owners_directory_mock_requests.ts`
- `page.tsx`
- `types/superadmin_owners_directory.types.ts`
- `constants/superadmin_owners_directory.constants.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_owners/owners_directory`.

Observed capabilities: Owner directory; approvals; create owner; role permissions; owner detail

- `components/SuperadminOwnersDirectoryFilters.tsx`
- `components/SuperadminOwnersDirectoryTable.tsx`
- `components/SuperadminOwnersDirectoryMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_owners`. Canonical route: `/frontend_superadmin/superadmin_owners/owners_directory`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_owners_directory.url_config.ts`. Existing local adapter files: `api/superadmin_owners_directory.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminOwnersDirectoryData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Owner directory; approvals; create owner; role permissions; owner detail. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_owners_directory_mock_owners.ts`, `mocks/superadmin_owners_directory_mock_requests.ts`. Existing preview test: `tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminOwnersDirectoryPreviewHarness.tsx`. Regression test: `tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_owners/owners_directory/tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation. Existing generic status badge, formatters, pagination and legacy data adapters remain host dependencies. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_owners/owners_directory`; register `/frontend_superadmin/superadmin_owners/owners_directory`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Static decomposition checkpoint — 2026-12-07

Source checkpoint `d8e14a87ee14ba7841a75f3412777c62c826a0f4`: 14 executable business files. Existing preview JSX now lives in the following capability-owned sections (no new server contract):
- `components/SuperadminOwnersDirectoryCreatePreview.tsx`
- `components/SuperadminOwnersDirectoryList.tsx`
- `components/SuperadminOwnersDirectoryPendingList.tsx`
- `components/SuperadminOwnersDirectoryPermissionsPreview.tsx`
- `components/SuperadminOwnersDirectorySelected.tsx`

This user-approved static-only continuation does not execute runtime tests or build. The local preview harness remains, while complete standalone host contracts, canonical MSW transport coverage and backend lifecycle alignment are not established. See role-level PHASE_2_STATIC_HANDOFF.md for measured evidence and outstanding source findings.


## Residual repair 7A

Existing owner-request create adapter now retains explicitly declared source input fields instead of discarding the submitted payload. Lifecycle metadata remains adapter-owned. Existing Owner role caller of updateStatus is untouched. Browser storage and server authorization remain P0; this repair is local data-integrity only. Regression test authored, not executed.


## Residual Batch 12

Legacy adapter excludes soft-deleted requests in detail and status updates; existing status union is enforced at the boundary. Missing/deleted updates return null. No new approval transition or authorization rules. Regression source expanded, not executed.


## Phase 3 Batch 1 — presentation and preview contract repair

The existing unavailable account actions now use a keyboard-accessible native disclosure instead of a hover-only disabled menu, with all mutation controls still disabled; view profile has a row-specific label and selection clears when leaving the all-owner view. Table header scopes added. No account or authorization behavior invented. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

Local request status adapter rejects non-text reasons before storage access. Legacy text reason/message conflation and transition/authorization policy remain unresolved; no new status semantics or persistence contract. Regression source authored; not executed.


## Phase 4 Batch 1 — production containment

Create/list/get/update status reject production and non-browser use before reading/writing storage. Existing development/test signatures and legacy reason/message semantics retained. Public inbound request adapter remains outside role scope; no verified persistence or tenant lifecycle.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `e3173cdbd2ffeadf3a4927e6498d0f28b18c417e` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_OWNERS_DIRECTORY_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: All owners; Approval queue; Provision administrator; Permissions.
- Retained adapter evidence: ownerRequestsApi.create/list/getById/updateStatus — local draft, record schema and legacy beds alias; state transitions not authoritative. Needed authoritative evidence (requirements, not a proposed server schema): Owner identity, request ownership and approval transitions, permissions and retention.
- Added `api/superadmin_owners_directory.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminOwnersDirectoryPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — legacy fixture type-check enablement

Removed legacy file-wide `@ts-nocheck` from capability-owned fixture literals, preserving data and export names. These inferred fixtures are not verified API DTOs. No compiler or runner executed; type-check results deferred.


## Closure A1 — canonical source naming

- Moved types/SuperadminOwnersDirectory.types.ts to types/superadmin_owners_directory.types.ts; direct owning imports updated, exported names and data preserved.
- Moved types/SuperadminOwnersDirectoryPreview.types.ts to types/superadmin_owners_directory_preview.types.ts; direct owning imports updated, exported names and data preserved.
- Moved utils/SuperadminOwnersDirectory.constants.ts to constants/superadmin_owners_directory.constants.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.


## Closure A1 — local presentation dependency

Replaced the host-wide business status registry with an owning legacy status badge retaining its exact existing mapping and markup. INR formatter moved into owning utility by exact source-backed duplication. Generic host Pagination remains an explicit dependency. Unknown status fallback and existing visual semantics preserved, including legacy In Progress neutral mapping where applicable; semantic redesign deferred to A2/authoritative contract. Regression source authored, not executed.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_owners_directory.url_config.ts (blob e3173cdbd2ffeadf3a4927e6498d0f28b18c417e). Literal route destinations: `/frontend_superadmin/superadmin_owners`, `/frontend_superadmin/superadmin_owners/owners_directory`, `/frontend_superadmin/superadmin_owners?tab=pending`, `/frontend_superadmin/superadmin_owners?tab=create`, `/frontend_superadmin/superadmin_owners?tab=permissions`, `/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=all`, `/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=pending`, `/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=create`, `/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=permissions`.
- Source tab selectors: `all`, `pending`, `create`, `permissions`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_owners_directory.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_owners_directory.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 20; component files: 11; local mock sources: 2; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminOwnersDirectoryPreviewHarness.tsx (blob 70cfe4e2bb0f8ef5c7dfba5b39379eeb4e8c9dd3); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (6, all NOT_RUN): tests/SuperadminOwnersDirectoryArchiveSearch.test.tsx, tests/SuperadminOwnersDirectoryLegacyPresentation.test.tsx, tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx, tests/SuperadminOwnersDirectoryRequestAdapter.test.ts, tests/superadmin_owners_directory.query_keys.test.ts, tests/superadmin_owners_directory.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminOwnersDirectoryCreatePreview.tsx`
- `components/SuperadminOwnersDirectoryFilters.tsx`
- `components/SuperadminOwnersDirectoryLegacyRecords.tsx`
- `components/SuperadminOwnersDirectoryLegacyStatusBadge.tsx`
- `components/SuperadminOwnersDirectoryList.tsx`
- `components/SuperadminOwnersDirectoryMain.tsx`
- `components/SuperadminOwnersDirectoryPendingList.tsx`
- `components/SuperadminOwnersDirectoryPermissionsPreview.tsx`
- `components/SuperadminOwnersDirectoryRouteHost.tsx`
- `components/SuperadminOwnersDirectorySelected.tsx`
- `components/SuperadminOwnersDirectoryTable.tsx`

### Local source boundaries
- `api/superadmin_owners_directory.api.ts`
- `api/superadmin_owners_directory.query_keys.ts`
- `constants/superadmin_owners_directory.constants.ts`
- `hooks/useSuperadminOwnersDirectoryData.ts`
- `schemas/superadmin_owners_directory_legacy_request.schemas.ts`
- `schemas/superadmin_owners_directory_stored_record.schemas.ts`
- `types/superadmin_owners_directory.types.ts`
- `types/superadmin_owners_directory_preview.types.ts`
- `utils/superadmin_owners_directory_currency.utils.ts`

## Closure A4 — residual source checkpoint

Owner preview list and legacy table visually redact contact fields without mutating records or changing selection/search; existing owner preview detail keeps original sample contact values. Local contact formatter and tests added. Named radius, divider and hover tokens retained; named table and larger view targets. Pending request and other list masking, backend field authorization and data minimization remain unresolved. New utility raises physical business count from 20 to 21 (target 5–20; below >25 mega-module threshold); explicit target deviation to keep shared presentation logic capability-local rather than create a fake submodule.

A4 current business-source count: 21; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminOwnersDirectoryFilters.tsx` — 66fb4c235fcf157905a3741de963029f5e3d12c3
- `components/SuperadminOwnersDirectoryLegacyStatusBadge.tsx` — 1cc74b59c8b44200b90ff61dd2f670f5962ecabe
- `components/SuperadminOwnersDirectoryList.tsx` — beb774d16bc7c9ca495d78ecae9414024686d087
- `components/SuperadminOwnersDirectoryTable.tsx` — 7cb854a9efad5420bac6ccf7a4df1b7b99030300
- `loading.tsx` — 480613aa2318e6925762fd13ed44017a6ec20c93
- `tests/SuperadminOwnersDirectoryLegacyPresentation.test.tsx` — 4dc2ee50e3ffef426ffdddb2f1f1bc33da07ada8
- `tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx` — 0c8956d4de8595efaac503df42489310db623ffd
- `utils/superadmin_owners_directory_contact.utils.ts` — 8826e040af9b69519fc798994e0ecd0d9d59ce68

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Pending request cards mask contact fields using the A4 owning helper, stable record keys, wrapping and empty state; permissions and detail borders use semantic tokens. Owner Directory remains at 21 business files, above the target of 20; do not split solely to satisfy an inventory count.

Candidate source/catalog blob evidence:
- `components/SuperadminOwnersDirectoryPendingList.tsx` — 3d1d7ee0b25b211ad6b8b657b9685e621aba6c82
- `components/SuperadminOwnersDirectoryPermissionsPreview.tsx` — 8bbd094a3eca688f55156c9173aa0e68546af8d0
- `components/SuperadminOwnersDirectorySelected.tsx` — 4a2c96bd9eefb1930d13f2363f452fdbdd56b8b7
- `locales/superadmin_owners_directory_en.json` — ef12e91620690f8e4c92d25ce827df4edab03033
- `locales/superadmin_owners_directory_hi.json` — 0d8c9e4cb252fa5f08c4dc5336fba21d6bbfec84
- `tests/SuperadminOwnersDirectoryPreviewHarness.test.tsx` — 728ea6fc412e579c406fc9ab509ad2f8b99c8f34

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
