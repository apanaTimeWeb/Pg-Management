---
feature: "superadmin_analytics_reports"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Platform analytics — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Platform analytics is part of the Superadmin role. Existing UI evidence: PG reports; user reports; subscription reports; financial reports; operations reports. Existing component and mock dashboard statistics; reporting API not verified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminAnalyticsReportsHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state and archive selection remain unchanged.
- This is a route presentation contract only. Other retained adapters and hooks require independent host dependency review; verified analytics data, reporting, authorization and tenant contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `components/SuperadminAnalyticsReportsCharts.tsx`
- `components/SuperadminAnalyticsReportsHeader.tsx`
- `components/SuperadminAnalyticsReportsKPIs.tsx`
- `components/SuperadminAnalyticsReportsTopProperties.tsx`
- `components/SuperadminAnalyticsReportsMain.tsx`
- `config/superadmin_analytics_reports.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminAnalyticsReportsData.ts`
- `loading.tsx`
- `mocks/superadmin_analytics_reports_mock_dashboard_stats.ts`
- `page.tsx`
- `types/superadmin_analytics_reports.types.ts`
- `constants/superadmin_analytics_reports.constants.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_analytics/analytics_reports`.

Observed capabilities: PG reports; user reports; subscription reports; financial reports; operations reports

- `components/SuperadminAnalyticsReportsCharts.tsx`
- `components/SuperadminAnalyticsReportsHeader.tsx`
- `components/SuperadminAnalyticsReportsKPIs.tsx`
- `components/SuperadminAnalyticsReportsTopProperties.tsx`
- `components/SuperadminAnalyticsReportsMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_analytics`. Canonical route: `/frontend_superadmin/superadmin_analytics/analytics_reports`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_analytics_reports.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminAnalyticsReportsData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: PG reports; user reports; subscription reports; financial reports; operations reports. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing component and mock dashboard statistics; reporting API not verified.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing component and mock dashboard statistics; reporting API not verified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_analytics_reports_mock_dashboard_stats.ts`. Existing preview test: `tests/SuperadminAnalyticsReportsPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing component and mock dashboard statistics; reporting API not verified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminAnalyticsReportsPreviewHarness.tsx`. Regression test: `tests/SuperadminAnalyticsReportsPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_analytics/analytics_reports/tests/SuperadminAnalyticsReportsPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation. Existing chart primitives: `@/components/ui/charts/AreaChart`, `@/components/ui/charts/DonutChart`. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_analytics/analytics_reports`; register `/frontend_superadmin/superadmin_analytics/analytics_reports`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Static decomposition checkpoint — 2026-12-07

Source checkpoint `d8e14a87ee14ba7841a75f3412777c62c826a0f4`: 14 executable business files. Existing preview JSX now lives in the following capability-owned sections (no new server contract):
- `components/SuperadminAnalyticsReportsFinancialPreview.tsx`
- `components/SuperadminAnalyticsReportsOperationalPreview.tsx`
- `components/SuperadminAnalyticsReportsPgPreview.tsx`
- `components/SuperadminAnalyticsReportsSubscriptionPreview.tsx`
- `components/SuperadminAnalyticsReportsUserPreview.tsx`

This user-approved static-only continuation does not execute runtime tests or build. The local preview harness remains, while complete standalone host contracts, canonical MSW transport coverage and backend lifecycle alignment are not established. See role-level PHASE_2_STATIC_HANDOFF.md for measured evidence and outstanding source findings.


## Residual Batch 10

Legacy analytics snapshot's missing identifiers now resolve from exact existing source fixtures locally; typed return, no sibling import or live analytics response implied. Regression test authored, not executed.


## Phase 3 Batch 1 — presentation and preview contract repair

The three global report selectors have accessible labels and an explicit preview-only description. The existing unsupported custom-date option remains visible but disabled because no custom-date workflow exists. Other choices remain editable; no reporting data is fabricated. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `d29634d84e5ea12474fe216d5ce1e1ec6603fd1e` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_ANALYTICS_REPORTS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: PG reports; User reports; Subscriptions; Financials; Operations.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Report periods, aggregate definitions, filter semantics, export permissions and pagination.
- Added `api/superadmin_analytics_reports.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminAnalyticsReportsPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminAnalyticsReports.types.ts to types/superadmin_analytics_reports.types.ts; direct owning imports updated, exported names and data preserved.
- Moved utils/SuperadminAnalyticsReports.constants.ts to constants/superadmin_analytics_reports.constants.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_analytics_reports.url_config.ts (blob d29634d84e5ea12474fe216d5ce1e1ec6603fd1e). Literal route destinations: `/frontend_superadmin/superadmin_analytics`, `/frontend_superadmin/superadmin_analytics/analytics_reports`, `/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=pg`, `/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=users`, `/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=subscriptions`, `/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=financial`, `/frontend_superadmin/superadmin_analytics/analytics_reports?view=workspace&tab=operational`.
- Source tab selectors: `pg`, `users`, `subscriptions`, `financial`, `operational`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_analytics_reports.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 16; component files: 12; local mock sources: 3; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminAnalyticsReportsPreviewHarness.tsx (blob 6e9f5498460370ee79bc77bb452782a5168f6b8c); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminAnalyticsReportsFixture.test.ts, tests/SuperadminAnalyticsReportsPreviewHarness.test.tsx, tests/superadmin_analytics_reports.query_keys.test.ts, tests/superadmin_analytics_reports.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminAnalyticsReportsCharts.tsx`
- `components/SuperadminAnalyticsReportsFinancialPreview.tsx`
- `components/SuperadminAnalyticsReportsHeader.tsx`
- `components/SuperadminAnalyticsReportsKPIs.tsx`
- `components/SuperadminAnalyticsReportsLegacyRecords.tsx`
- `components/SuperadminAnalyticsReportsMain.tsx`
- `components/SuperadminAnalyticsReportsOperationalPreview.tsx`
- `components/SuperadminAnalyticsReportsPgPreview.tsx`
- `components/SuperadminAnalyticsReportsRouteHost.tsx`
- `components/SuperadminAnalyticsReportsSubscriptionPreview.tsx`
- `components/SuperadminAnalyticsReportsTopProperties.tsx`
- `components/SuperadminAnalyticsReportsUserPreview.tsx`

### Local source boundaries
- `api/superadmin_analytics_reports.query_keys.ts`
- `constants/superadmin_analytics_reports.constants.ts`
- `hooks/useSuperadminAnalyticsReportsData.ts`
- `types/superadmin_analytics_reports.types.ts`

## Closure A4 — residual source checkpoint

Top-properties table uses the verified host divide-border alias.

A4 current business-source count: 16; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminAnalyticsReportsTopProperties.tsx` — 929021fd2df5da584f62f125bf94a63af87a681c

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.
