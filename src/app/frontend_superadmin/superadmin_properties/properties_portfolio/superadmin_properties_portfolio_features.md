---
feature: "superadmin_properties_portfolio"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Property portfolio — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Property portfolio is part of the Superadmin role. Existing UI evidence: All PGs; pending; suspended/expired; archived; onboarding; details. Existing generic route and PG management component retained; status filters are not automatically independent aggregates. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Route page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; host passes the first tab value when repeated. Existing redirects and query preservation remain unchanged.
- `SuperadminPropertiesPortfolioHostInput` in `contracts/host-stubs.d.ts` requires the onboarding destination and `onNavigate(href: string): void` callback; optional tab initializes/synchronizes local view state. Next.js client route host supplies router.push. Standalone preview receives the same explicit input. Next Link retains package dependency for visible links.
- Page-only onboarding route config import remains host route composition. Legacy pricing adapter and real property, authorization, tenant and persistence contracts remain unresolved; this presentation port does not assert them. Host CSS tokens remain the theme contract.

### Physical source inventory
- `api/superadmin_properties_portfolio.api.ts`
- `components/SuperadminPropertiesPortfolioMain.tsx`
- `config/superadmin_properties_portfolio.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_properties/properties_portfolio`.

Observed capabilities: All PGs; pending; suspended/expired; archived; onboarding; details

- `components/SuperadminPropertiesPortfolioMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_properties`. Canonical route: `/frontend_superadmin/superadmin_properties/properties_portfolio`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_properties_portfolio.url_config.ts`. Existing local adapter files: `api/superadmin_properties_portfolio.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: All PGs; pending; suspended/expired; archived; onboarding; details. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing generic route and PG management component retained; status filters are not automatically independent aggregates.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing generic route and PG management component retained; status filters are not automatically independent aggregates. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing generic route and PG management component retained; status filters are not automatically independent aggregates. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminPropertiesPortfolioPreviewHarness.tsx`. Regression test: `tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_properties/properties_portfolio/tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; The preview injects a tab and navigation callback; the route host alone uses the Next router. Host injects onboarding destination via `contracts/SuperadminPropertiesPortfolioNavigation.ts`; no sibling business import in the workspace. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_properties/properties_portfolio`; register `/frontend_superadmin/superadmin_properties/properties_portfolio`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Static decomposition checkpoint — 2026-12-07

Source checkpoint `d8e14a87ee14ba7841a75f3412777c62c826a0f4`: 9 executable business files. Existing preview JSX now lives in the following capability-owned sections (no new server contract):
- `components/SuperadminPropertiesPortfolioList.tsx`
- `components/SuperadminPropertiesPortfolioSelected.tsx`

This user-approved static-only continuation does not execute runtime tests or build. The local preview harness remains, while complete standalone host contracts, canonical MSW transport coverage and backend lifecycle alignment are not established. See role-level PHASE_2_STATIC_HANDOFF.md for measured evidence and outstanding source findings.


## Residual Batch 12

Legacy pricing drafts validated using the existing PricingRule field definitions and documented month bounds; unknown fields rejected and missing/deleted deletion targets fail. Negative adjustments and wraparound months remain accepted pending policy confirmation. This is local input integrity, not financial authorization. Regression source authored, not executed.


## Phase 3 Batch 1 — presentation and preview contract repair

Onboarding compatibility link now delegates normal clicks through the existing host navigation callback, retains native href behavior and removes next/link from standalone presentation. Existing destination, sample selection and unavailable writes retained. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

Local pricing validation rejects whitespace-only property identifiers and names without changing valid submitted strings or inventing season/adjustment limits. Property identity authorization and real persistence remain CONTRACT_MISSING. Regression source extended; not executed.


## Phase 4 Batch 1 — production containment

List/create/delete reject production and non-browser use before shared storage. Existing draft validation and local actor/record semantics retained in development/test only; no production property authority.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `cd66068a8de505de1a6bdc1bc0c8e604caef9fe8` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_PROPERTIES_PORTFOLIO_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: pricingApi.listByProperty/create/delete — local rule validation, no verified tenant/property authority. Needed authoritative evidence (requirements, not a proposed server schema): Property identity, ownership, portfolio metrics, pricing constraints and mutation authority.
- Added `api/superadmin_properties_portfolio.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminPropertiesPortfolioPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminPropertiesPortfolioPreview.types.ts to types/superadmin_properties_portfolio_preview.types.ts; direct owning imports updated, exported names and data preserved.
- Moved types/SuperadminPropertiesPortfolio.types.ts to types/superadmin_properties_portfolio.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_properties_portfolio.url_config.ts (blob cd66068a8de505de1a6bdc1bc0c8e604caef9fe8). Literal route destinations: `/frontend_superadmin/superadmin_properties`, `/frontend_superadmin/superadmin_properties/properties_portfolio`, `/frontend_superadmin/superadmin_properties?tab=pending`, `/frontend_superadmin/superadmin_properties?tab=suspended`, `/frontend_superadmin/superadmin_properties?tab=archived`, `/frontend_superadmin/superadmin_properties?tab=add`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_properties_portfolio.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_properties_portfolio.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 13; component files: 5; local mock sources: 1; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminPropertiesPortfolioPreviewHarness.tsx (blob 74459b3e0e4f970c76b3d60ead9efce25ef11c36); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (5, all NOT_RUN): tests/SuperadminPropertiesPortfolioFilter.test.ts, tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx, tests/SuperadminPropertiesPortfolioPricingAdapter.test.ts, tests/superadmin_properties_portfolio.query_keys.test.ts, tests/superadmin_properties_portfolio.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminPropertiesPortfolioLegacyRecords.tsx`
- `components/SuperadminPropertiesPortfolioList.tsx`
- `components/SuperadminPropertiesPortfolioMain.tsx`
- `components/SuperadminPropertiesPortfolioRouteHost.tsx`
- `components/SuperadminPropertiesPortfolioSelected.tsx`

### Local source boundaries
- `api/superadmin_properties_portfolio.api.ts`
- `api/superadmin_properties_portfolio.query_keys.ts`
- `hooks/useSuperadminPropertiesPortfolioSelection.ts`
- `schemas/superadmin_properties_portfolio_pricing_draft.schemas.ts`
- `schemas/superadmin_properties_portfolio_stored_record.schemas.ts`
- `types/superadmin_properties_portfolio.types.ts`
- `types/superadmin_properties_portfolio_preview.types.ts`
- `utils/SuperadminPropertiesPortfolioFilter.ts`

## Closure A4 — residual source checkpoint

Selection is view-scoped by ID, resolved from existing fixtures; route changes clear stale details. Empty search state and named view actions added. Occupancy helper avoids invalid CSS widths; unavailable values are explicit, bar capped without changing underlying valid counts. Hardcoded manager/cook and inferred student counts replaced with unavailable values; unverified login restriction no longer asserted. Six bilingual keys and regression source added. Actual data, contact policy and authorization remain unavailable.

A4 current business-source count: 14; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminPropertiesPortfolioList.tsx` — 91ea46b6e3c8e22a776e8f8b61b8f3a62a5d118f
- `components/SuperadminPropertiesPortfolioSelected.tsx` — cffe74d70855f9aeecc3686b4ab681b8297d206b
- `hooks/useSuperadminPropertiesPortfolioSelection.ts` — d5f0f9ff5355f0bcddd0515386be9cff0ad3431b
- `locales/superadmin_properties_portfolio_en.json` — fd79f0cf4c59059f0599a87221457fa92ee9fb1c
- `locales/superadmin_properties_portfolio_hi.json` — aaec7543b50bb643c425ebf310b6585165857561
- `tests/SuperadminPropertiesPortfolioFilter.test.ts` — cb73e55d0e5ad64df440c310b714f10f63f94e9e
- `tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx` — 9899752dde5e6a0466c9b4d954f03fa02d47d155
- `utils/superadmin_properties_portfolio_occupancy.utils.ts` — c04a95ef4ab6267812f44be46633fd3c9437a755

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Masks mobile numbers in the property sample list using a capability-owned utility with unit and integration test source. Search, selection, occupancy and route behavior retained. Physical business source count becomes 15.

Candidate source/catalog blob evidence:
- `components/SuperadminPropertiesPortfolioList.tsx` — e588c919edf67b5a69e4ffb982b69e891f32d2f4
- `tests/SuperadminPropertiesPortfolioFilter.test.ts` — 07621b5a5531092d098326c6431a38e5ce46898e
- `tests/SuperadminPropertiesPortfolioPreviewHarness.test.tsx` — 96441081755bbc05a28237b177fff0c2407aad79
- `utils/superadmin_properties_portfolio_contact.utils.ts` — 27f5535d1f259fe9428f511c7c1629d3309ec4cb

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
