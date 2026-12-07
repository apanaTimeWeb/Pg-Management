---
feature: "superadmin_master_data_catalog"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Master data — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Master data is part of the Superadmin role. Existing UI evidence: PG types; room types; bed types; facilities; student categories; document types; ID proof types; fee types; payment modes; complaint categories; maintenance categories; leave types; visitor types; meal types; expenses; notification types. Existing category editor and create/delete dialogs; category lifecycle contracts not verified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Route page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed to the workspace as an optional string. `SuperadminMasterDataCatalogHostInput` in `contracts/host-stubs.d.ts` is used by both workspace and preview. Existing category selection, default fallback, local draft mutations and debounce remain unchanged.
- React and UI packages retain installed declarations; the theme contract documents host CSS. No Next navigation hook is required in the catalog state. Local fixtures are not authoritative master records. Backend validation, persistence, authorization and tenant scope remain CONTRACT_MISSING.

### Physical source inventory
- `components/SuperadminMasterDataCatalogDeleteModal.tsx`
- `components/SuperadminMasterDataCatalogFormModal.tsx`
- `components/SuperadminMasterDataCatalogMain.tsx`
- `config/superadmin_master_data_catalog.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_master_data/master_data_catalog`.

Observed capabilities: PG types; room types; bed types; facilities; student categories; document types; ID proof types; fee types; payment modes; complaint categories; maintenance categories; leave types; visitor types; meal types; expenses; notification types

- `components/SuperadminMasterDataCatalogDeleteModal.tsx`
- `components/SuperadminMasterDataCatalogFormModal.tsx`
- `components/SuperadminMasterDataCatalogMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_master_data`. Canonical route: `/frontend_superadmin/superadmin_master_data/master_data_catalog`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_master_data_catalog.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: PG types; room types; bed types; facilities; student categories; document types; ID proof types; fee types; payment modes; complaint categories; maintenance categories; leave types; visitor types; meal types; expenses; notification types. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing category editor and create/delete dialogs; category lifecycle contracts not verified.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing category editor and create/delete dialogs; category lifecycle contracts not verified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminMasterDataCatalogPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing category editor and create/delete dialogs; category lifecycle contracts not verified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminMasterDataCatalogPreviewHarness.tsx`. Regression test: `tests/SuperadminMasterDataCatalogPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_master_data/master_data_catalog/tests/SuperadminMasterDataCatalogPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; Next.js search parameters are supplied by a test-only route shim.  No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_master_data/master_data_catalog`; register `/frontend_superadmin/superadmin_master_data/master_data_catalog`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


### Batch 5 local catalog form validation

The existing name and code required markers, 2–4 character code hint, and unique identifier requirement now drive RHF/Zod validation. Codes normalize to uppercase and local category duplicates are rejected against all records (not just filtered rows). No server uniqueness or persistence claim. Modal labels and inline errors are linked; existing local deletion confirmation remains, with full shared confirmation/focus management pending. Tests authored, not executed.


## Residual Batch 8C — catalog dialog boundary

Native dialog top layer, labelled form and destructive alertdialog, initial focus, Escape cancellation and focus restoration added; non-browser DOM harness fallback only. The existing shared useConfirm hook supplies the confirmation promise; local renderer is retained because shared ConfirmDialog lacks native modal focus containment and accessible dialog semantics. Deletion captures category and record identity at request time and remains local-only. Tests authored, not executed. Actual browser keyboard/focus behavior remains deferred.


## Phase 3 Batch 2 — standalone preview repair

Reuses the existing capability-local delete dialog and the existing local catalog state (isDeleteOpen, deleteRecord, handleDelete) rather than importing the host useConfirm hook. Category changes cancel pending deletion, cancellation preserves the sample record, confirmation affects only the local preview. No server mutation.

The preview's reachable literal repository import closure was statically inspected. No external repository source import remains in that closure. Tests authored, execution DEFERRED_TO_HOST_RUNTIME. Full folder portability, transport parity and host runtime integration remain unverified.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `1f3dd60b3f07b2be398e02e45cee3393176d1bde` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_MASTER_DATA_CATALOG_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Master-record identity, allowed fields, dependencies and deletion restrictions.
- Added `api/superadmin_master_data_catalog.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminMasterDataCatalogPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved constants/SuperadminMasterDataCatalogCategories.ts to constants/superadmin_master_data_catalog_categories.constants.ts; direct owning imports updated, exported names and data preserved.
- Moved types/SuperadminMasterDataCatalogFormModal.types.ts to types/superadmin_master_data_catalog_form_modal.types.ts; direct owning imports updated, exported names and data preserved.
- Moved types/SuperadminMasterDataCatalog.types.ts to types/superadmin_master_data_catalog.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_master_data_catalog.url_config.ts (blob 1f3dd60b3f07b2be398e02e45cee3393176d1bde). Literal route destinations: `/frontend_superadmin/superadmin_master_data`, `/frontend_superadmin/superadmin_master_data/master_data_catalog`, `/frontend_superadmin/superadmin_master_data?tab=roomTypes`, `/frontend_superadmin/superadmin_master_data?tab=bedTypes`, `/frontend_superadmin/superadmin_master_data?tab=facilities`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_master_data_catalog.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 10; component files: 3; local mock sources: 1; schemas: 1. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminMasterDataCatalogPreviewHarness.tsx (blob 6cc2caa06f6432bc5fa3419ae4d36d2f670bb4cf); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (3, all NOT_RUN): tests/SuperadminMasterDataCatalogPreviewHarness.test.tsx, tests/superadmin_master_data_catalog.query_keys.test.ts, tests/superadmin_master_data_catalog.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminMasterDataCatalogDeleteModal.tsx`
- `components/SuperadminMasterDataCatalogFormModal.tsx`
- `components/SuperadminMasterDataCatalogMain.tsx`

### Local source boundaries
- `api/superadmin_master_data_catalog.query_keys.ts`
- `constants/superadmin_master_data_catalog_categories.constants.ts`
- `hooks/useSuperadminMasterDataCatalogDialog.ts`
- `hooks/useSuperadminMasterDataCatalogState.ts`
- `schemas/superadmin_master_data_catalog_draft.schemas.ts`
- `types/superadmin_master_data_catalog.types.ts`
- `types/superadmin_master_data_catalog_form_modal.types.ts`

### A3 targeted behavior and limitations

Added a named search field, explicit keyboard-accessible status action and responsive table height cap. Preview catalog operations remain local. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

RHF dirty draft now guards Cancel, close and Escape through an inline explicit keep/discard prompt and a dirty-only beforeunload listener. Existing local save/delete behavior retained; host-driven category and route changes are not intercepted. Three English/Hindi key pairs added; no provider wiring. Existing harness test extended.

A4 current business-source count: 10; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminMasterDataCatalogFormModal.tsx` — 92f2e09dfd8418d08fdb76a19b41ab86e32875bc
- `locales/superadmin_master_data_catalog_en.json` — 2aafaa6d9080d2ec198b79fb5b96aa64ca67fa63
- `locales/superadmin_master_data_catalog_hi.json` — ff0bd728e2215dbb7ccff0bb2b98a3653df56efc
- `tests/SuperadminMasterDataCatalogPreviewHarness.test.tsx` — 2274c80fb434e3707b09510b49dc41356848aa9a

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.
