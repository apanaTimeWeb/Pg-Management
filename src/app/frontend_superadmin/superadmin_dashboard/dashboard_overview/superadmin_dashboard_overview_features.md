---
feature: "superadmin_dashboard_overview"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Executive dashboard — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Executive dashboard is part of the Superadmin role. Existing UI evidence: KPIs; acquisition chart; latest requests. Existing dashboard adapter reads mock statistics. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- The workspace has no external application-host import. It accepts an optional `SuperadminDashboardOverviewPreviewInput` in `contracts/host-stubs.d.ts` containing the existing KPI, subscription and revenue sample-card shapes. The standalone harness can inject an empty fixture; omitted inputs retain the original demonstration values. Icons use the installed lucide-react package type. Theme tokens remain host CSS.
- This is a display fixture contract, not a live dashboard data source. System-health/alert samples remain static, and the period selector does not establish real filtering. Retained legacy API/hook dependencies, authoritative statistics, authorization and tenant contracts remain CONTRACT_MISSING or NOT_VERIFIED. No invented API or authentication declaration.

### Physical source inventory
- `api/superadmin_dashboard_overview.api.ts`
- `components/SuperadminDashboardOverviewAcquisitionChart.tsx`
- `components/SuperadminDashboardOverviewKpiGrid.tsx`
- `components/SuperadminDashboardOverviewLatestRequestsTable.tsx`
- `components/SuperadminDashboardOverviewMain.tsx`
- `config/superadmin_dashboard_overview.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminDashboardOverviewData.ts`
- `loading.tsx`
- `mocks/superadmin_dashboard_overview_mock_dashboard_stats.ts`
- `page.tsx`
- `types/superadmin_dashboard_overview.types.ts`
- `constants/superadmin_dashboard_overview.constants.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_dashboard/dashboard_overview`.

Observed capabilities: KPIs; acquisition chart; latest requests

- `components/SuperadminDashboardOverviewAcquisitionChart.tsx`
- `components/SuperadminDashboardOverviewKpiGrid.tsx`
- `components/SuperadminDashboardOverviewLatestRequestsTable.tsx`
- `components/SuperadminDashboardOverviewMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_dashboard`. Canonical route: `/frontend_superadmin/superadmin_dashboard/dashboard_overview`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_dashboard_overview.url_config.ts`. Existing local adapter files: `api/superadmin_dashboard_overview.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminDashboardOverviewData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: KPIs; acquisition chart; latest requests. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing dashboard adapter reads mock statistics.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing dashboard adapter reads mock statistics. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_dashboard_overview_mock_dashboard_stats.ts`. Existing preview test: `tests/SuperadminDashboardOverviewPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing dashboard adapter reads mock statistics. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminDashboardOverviewPreviewHarness.tsx`. Regression test: `tests/SuperadminDashboardOverviewPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/tests/SuperadminDashboardOverviewPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; no framework routing stub is required. Existing legacy API storage adapter and `@/components/ui/charts/BarChart` remain host dependencies. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_dashboard/dashboard_overview`; register `/frontend_superadmin/superadmin_dashboard/dashboard_overview`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Residual repair 7A

Legacy dashboard snapshot referenced two undefined fixture identifiers. Exact original request and audit fixture arrays are now locally owned under dashboard mocks, imported explicitly; no sibling runtime import and no invented records. The existing mock return is inferred instead of cast to any. Separate browser-storage calculation hook remains a P0 legacy adapter finding. Regression test authored, not executed.


## Residual Batch 10

Legacy automatic browser-wide aggregate reading is unavailable until an authorized source exists. Existing active dashboard fixture and explicit presentation snapshot remain; corrected stale owner links using the observed route config. This is a security containment, not new aggregate service functionality. Regression source authored, not executed.


## Phase 3 — first UI data contract repair

Existing optional KPI fixture arrays retain their source-backed types and default samples. Explicit empty platform/subscription/financial metrics now render three honest empty states, rather than blank grids. Reporting period remains an editable presentation choice, explicitly identified as not affecting the sample values. Decorative alert cards without an action no longer suggest clickability. No new reporting API, metric semantics, or permissions invented. Regression source extended, unexecuted. Backend reporting contract remains CONTRACT_MISSING.


## Phase 3 Batch 2 — standalone preview repair

Harness now selects ACTIVE_RECORDS (existing input/default fixtures) or EMPTY_DATA (explicit empty metric arrays). Changing scenario resets the presentation state without live data requests; HTTP failure/permission/timeout parity remains CONTRACT_MISSING.

The preview's reachable literal repository import closure was statically inspected. No external repository source import remains in that closure. Tests authored, execution DEFERRED_TO_HOST_RUNTIME. Full folder portability, transport parity and host runtime integration remain unverified.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `7748f2357781200dbec1c3189548312c6fdf4b9b` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_DASHBOARD_OVERVIEW_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: platformApi.getDashboardStats — source fixture only, no transport. Needed authoritative evidence (requirements, not a proposed server schema): KPI definitions, periods, resource scope, report freshness and aggregation.
- Added `api/superadmin_dashboard_overview.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminDashboardOverviewPreviewHarness.tsx`: local ACTIVE_RECORDS / EMPTY_DATA switch now uses capability-owned mocks/scenarios registry; NOT MSW. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — preview architecture

Extracted owning child components `SuperadminDashboardOverviewHeader.tsx`, `SuperadminDashboardOverviewPreviewKpiGrid.tsx`, `SuperadminDashboardOverviewSubscriptionFinancialPanels.tsx`, `SuperadminDashboardOverviewAlertsHealthPanels.tsx` from `SuperadminDashboardOverviewMain.tsx`. Existing preview markup, sample values, disabled operations, selector semantics and state ownership retained; only local child imports added. Added one regression case to existing preview harness test; not executed. No endpoint or host contract change.


## Closure A1 — canonical source naming

- Moved types/SuperadminDashboardOverview.types.ts to types/superadmin_dashboard_overview.types.ts; direct owning imports updated, exported names and data preserved.
- Moved utils/SuperadminDashboardOverview.constants.ts to constants/superadmin_dashboard_overview.constants.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_dashboard_overview.url_config.ts (blob 7748f2357781200dbec1c3189548312c6fdf4b9b). Literal route destinations: `/frontend_superadmin/superadmin_dashboard`, `/frontend_superadmin/superadmin_dashboard/dashboard_overview`, `/frontend_superadmin/superadmin_owners/owners_directory`, `/frontend_superadmin/superadmin_owners/owners_directory?view=workspace&tab=pending`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_dashboard_overview.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_dashboard_overview.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 13; component files: 8; local mock sources: 4; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminDashboardOverviewPreviewHarness.tsx (blob c7d32d33078aff61a909beb5685af6b0f862e210); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (5, all NOT_RUN): tests/SuperadminDashboardOverviewAggregateBoundary.test.ts, tests/SuperadminDashboardOverviewFixture.test.ts, tests/SuperadminDashboardOverviewPreviewHarness.test.tsx, tests/superadmin_dashboard_overview.query_keys.test.ts, tests/superadmin_dashboard_overview.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminDashboardOverviewAcquisitionChart.tsx`
- `components/SuperadminDashboardOverviewAlertsHealthPanels.tsx`
- `components/SuperadminDashboardOverviewHeader.tsx`
- `components/SuperadminDashboardOverviewKpiGrid.tsx`
- `components/SuperadminDashboardOverviewLatestRequestsTable.tsx`
- `components/SuperadminDashboardOverviewMain.tsx`
- `components/SuperadminDashboardOverviewPreviewKpiGrid.tsx`
- `components/SuperadminDashboardOverviewSubscriptionFinancialPanels.tsx`

### Local source boundaries
- `api/superadmin_dashboard_overview.api.ts`
- `api/superadmin_dashboard_overview.query_keys.ts`
- `constants/superadmin_dashboard_overview.constants.ts`
- `hooks/useSuperadminDashboardOverviewData.ts`
- `types/superadmin_dashboard_overview.types.ts`
