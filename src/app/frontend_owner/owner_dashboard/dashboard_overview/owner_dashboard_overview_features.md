---
role: owner
domain: owner_dashboard
submodule: dashboard_overview
version: 0.5.0
checkpoint: PF-005
status: PARTIAL_SOURCE_REPAIR_NOT_QUALIFIED
source_head: f4598c134eb2fa66e846f797880f45157729de1f
---
# Owner Dashboard Overview — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Preserve two existing dashboard experiences, not a new dashboard. Executive sample screen `/frontend_owner/dashboard` (PF-003) and operational dashboard `/frontend_owner/owner_dashboard` (PF-004/005) remain reachable through their existing route entries. No new protected route. Property creation, rent collection, students, complaints, notices, reports, tax and audit operations are owned by their original features, not this leaf. Read-only dashboard does not mutate them. Existing service must stay at its original path until consumer closure.

| Source at verified parent | Git blob SHA-1 | Responsibility |
|---|---|---|
| `owner_lib/owner_api/OwnerDashboard.ts` | `746075cd719733adf723a6b9c149883d0734b2e2` | Local synchronous aggregate, unchanged |
| `owner_dashboard/owner_dashboard_components/OwnerDashboardMain.tsx` | `303dd98ce8fad7279cb6a3fd09d6839a1a5c7520` | Compatibility component retained |
| `owner_dashboard/owner_dashboard_components/OwnerDashboardStatCards.tsx` | `ce3e96c84c5a415582388efd5990a786fcfdc985` | Compatibility component retained |
| `dashboard_overview/components/OwnerDashboardOverviewMain.tsx` | `c51f0b0034993b59d655543c71cadb468437607b` | Operational dashboard |
| `dashboard_overview/components/OwnerDashboardOverviewStatCards.tsx` | `1a2f0b797a852e4f89a28882cad5a75f1c2b4820` | Four operational metrics |
| `dashboard_overview/components/OwnerDashboardOverviewExecutiveView.tsx` | `a7b76e719ecb5386cc059b05b214b5948e808105` | Executive sample screen |
| `dashboard_overview/hooks/useOwnerDashboardOverviewData.ts` | `f733fcc1e6948d91233c827347f367ceacec8e1c` | Legacy data selection and chart options |
| `owner_components/OwnerPropertyContext.tsx` | `a00f66ffea26c84319ef895b2a3e83991426460b` | Existing role property provider |
| `owner_lib/owner_auth/OwnerSession.ts` | `f14cd7c1e85d169a3cfc2640425a13a656dd16b5` | Untrusted browser session |
| `OwnerI18n.tsx` | `3f3ed0316e6c8b907c3eadaf5bcc4d73c8916088` | Role language provider; limited catalog |
| `owner_lib/owner_mock_seed.ts` | `410153ce3a031db907823ed98fbf4ce505970986` | Legacy demo source, not imported into new fixtures |
| `owner_properties/owner_properties_components/OwnerPropertiesMain.tsx` | `4b9f784596948057756193d08a89ecce6887e0aa` | External consumer of shared metrics (lines 13, 73, 109–121) |
| `src/lib/types/api.types.ts` | `27c0d37cc10d40dfa0678fc5e90219979791b04c` | Legacy loose response type, not verified backend |
| `src/app/globals.css` | `4a4efb06df806e36156949e16d1fa9a31bfe96b9` | Semantic token source |

Dependencies: React, Next Link and dynamic, lucide-react, ApexCharts/react-apexcharts; Zod and MSW only in the new test support. Exact host import contracts described in `contracts/host-stubs.d.ts`; global declarations intentionally not added to repository tsconfig. No shared feature API imports introduced in PF-005. Existing role imports explicitly temporary. Directory: `components/` (3), `hooks/` (1), `config/` (1), `types/` (1), `schemas/` (1), `contracts/` (1), `locales/` (2), `mocks/` (3), documentation trio (3). Tests/harness reserved PF-006; route-only canonical entry intentionally absent.

## 2. Screen Inventory & Component Responsibility Map

| Screen or region | Component | Data origin |
|---|---|---|
| Executive overview | ExecutiveView | Selected property name from context; fixed sample KPIs, admissions, activity and alerts; disclosure remains |
| Business health and alerts | Main | Legacy global/selected aggregates; existing score and grades |
| Quick actions | Main | Eleven verified route config destinations including current dashboards |
| Executive summary and profit calculation | Main | Global collection, expense categories and net profit |
| Expense breakdown | Main | Donut, global expense labels and values |
| Revenue health | Main | Area chart, selected property estimated Jun/Jul/Aug data |
| Operational view | Main + StatCards | Selected property ID/name and occupancy, vacant, pending and open issue metrics |
| Loading, empty, unavailable | Main | Hook status; existing create link, unavailable message |
| Route fallback | Existing domain error/loading | Safe error/reset and skeleton |

No editable fields, CRUD modals, toast, table sorting or actual mutation on dashboard. Quick actions navigate to owning features. Preserve all existing values and links from PF-003/004.

## 3. Navigation Contract & User Flows

`/frontend_owner/dashboard` remains a client route wrapper around ExecutiveView. `/frontend_owner/owner_dashboard` remains a server route wrapper, now imports the same canonical Main directly instead of through the retained compatibility wrapper. Both route exports unchanged. The planned `/frontend_owner/owner_dashboard/dashboard_overview` route is **not registered**. Do not redirect one existing dashboard to the other; they have distinct content. User selects an existing property; stale selection falls back to first available; loading/empty/no Owner session suppresses reads. Create PG CTA goes to `/frontend_owner/owner_properties/owner_create`. Operational route config contains complaints, dues, available beds, students, rent, notices, reports, accounts reports, create and both dashboard routes. ExecutiveView retains its existing seven link occurrences to six destinations: admissions enquiries, rent, complaints, dues, notice period, activity audit. Its config consolidation remains open. Login dynamically targets the operational URL, sidebar uses executive URL; neither changed.

## 4. API Contract & UI Data Requirements

No verified HTTP endpoint. `dashboardApi.getOwnerMetrics(ownerId, selection)` is a synchronous browser-storage aggregate; not authoritative backend, not a trusted authorization layer. Preserve existing public function/type because property cards consume it too. `types/owner_dashboard_overview.types.ts` repeats its 20-field structural projection for standalone tests, not a server contract. `schemas/owner_dashboard_overview.schemas.ts` checks finite signed amounts, nonnegative safe integer counts, percent and bed consistency, strict nested objects and bounded existing table arrays. Does not validate production reads in this packet. The host loose `ApiResponse` lacks canonical requestId and discriminated success/error structure. The test envelope is canonical-shaped and explicitly separate. Do not infer real endpoint from legacy URL config or test origin.

| UI field | Actual source / transformation |
|---|---|
| Property names / selection | OwnerPropertyContext |
| Health score | `clamp(round(occ*0.5 + complaint contribution + pending contribution), 0, 100)` with existing thresholds 85/70/55; pending contribution uses global pending |
| Alerts | Selected `openComplaints`, `pendingRent`, `vacantBeds` |
| Profit, margin | Global `netProfit = thisMonthCollection - totalExpenses`; margin rounded profit/revenue * 100 or 0 |
| Revenue | Current-month invoice amount where status exactly `Paid`; other statuses pending; UTC month |
| Expense | Property-scoped nondeleted expenses; date or createdAt prefix; categories staff_salary/maintenance/groceries retained even zero |
| Donut | Global expense categories and amounts |
| Area | Selected `collectionVsPending`: Jun 0.8/1.2, Jul 0.9/1.1, Aug 1/1 times current collection/pending; estimate, not history |
| Beds / occupancy | Related nondeleted rooms/beds; occupied statuses `Occupied`/`occupied`; remaining treated as vacant, existing known flaw |
| Legacy unused projection | totalPGs, rooms, yearly projection, staff, mess, occupancyByProperty, defaulters, vacantBedsList, latestEnquiries; retained interface; unscoped wallet proxy and dummy table mapping not replicated as truth |
| Executive sample | PF-003 hardcoded values and masked sample names; not derived from metrics |

Fixtures A1/A2 use anonymized aggregate values from legacy seed room/bed/invoice/expense/complaint/staff assignments (no names, credentials, raw records or browser seeding). A1: 5 rooms, 10 beds, 7 occupied, ₹34,000 collection, ₹22,000 pending, ₹70,000 expenses, 2 complaints. A2: 3 rooms, 5 beds, 3 occupied, ₹15,000 collection, ₹11,000 pending, ₹35,500 expenses, 1 complaint. Shared staff counted once for global total 4. B1 is intentionally synthetic positive-profit and all-clear case for separate scope. Unused mess/table values zero/empty only in test fixture, not proof of real-world absence. No fixture is imported from production.

## 5. Query Key Registry & Server State

Production still uses synchronous legacy reads, no TanStack server query, cache key, or invalidation contract. Test-only options in `mocks/handlers/owner_dashboard_overview.handlers.ts` use `['owner','dashboard_overview','test',tenantId,branchId,userId,ownerId,selection,scenario]`, retry false, explicit injected fetch, abort signal, omit credentials, no redirect or cache, verified response identity/status. Two allowed synthetic scopes A/B; each has distinct fixture properties. Strict matching includes branch null and selection. No client fixture scope accepted as production auth.

## 6. Mutation Inventory & Lifecycle Operations

None. Only local selected property and navigation. No create, edit, delete, upload, payment or other mutation is authored. No optimistic success. Test-only transport GET with non-GET 405. Idempotency, CSRF, transaction and audit requirements belong to owning mutations and are not globally waived.

## 7. Permissions and Role Rules

Owner role retained; browser getSession check in hook is UX containment only. Property provider may seed demo session and trust client ID. `BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND`. Require trusted server session, explicit tenant/branch and owner profile relationship, authorized property list, deny 401/403 and scoped field projection. Never assume user ID equals owner ID. No active canonical protected route or role expansion. Fixtures identities are unrelated to real users.

## 8. State Ownership & Architecture Flow

Existing host layout/provider → route → Main → local hook → existing OwnerDashboard service → browser store (legacy violation open). ExecutiveView reads role context only. Local hook owns property selection and derives global/property aggregates and original chart options. New type/schema modules are independent of host; test fixture → scenario → MSW handler → explicitly injected test query → future isolated harness. No production import of test code. PF-006 will need adapters for existing hook/context/service and chart rendering, not fabricated backend integration.

## 9. Offline, Loading, Empty, and Error States

PF-004 preserved in-component spinner with accessible label, empty CTA, unavailable message, existing route loading skeleton and safe error retry. No verified offline support. Test scenarios ACTIVE_RECORDS, EMPTY_DATA (null metrics), SERVER_500_ERROR, NETWORK_TIMEOUT (15 s delayed 504, not literal network disconnection), UNAUTHORIZED_401, FORBIDDEN_403. State rendering of those statuses through harness is PF-006 work. A missing live session does not indicate verified server denial. Dedicated EmptyState extraction deferred because current Main must also change atomically and is outside PF-005. No duplicate unused component created.

## 10. Security and PII Rules (Data Masking & Guards)

No secrets, real person names, emails, passwords, phones or original room IDs added in mocks. Executive legacy sample names masked in PF-003. Existing unused service table fields may include PII, global wallets are unscoped, seed fabricates client session, legacy localStorage holds entities; all unresolved. Fixtures exact-scope validation is a test guard only. Do not log raw payloads or errors; error boundary safe. Server permissions, masking, tenant isolation, cache clear/logout, demo removal require host/backend work. Fixture transport uses `.invalid` and no default fetch; never attach to production bootstrap.

## 11. Accessibility Requirements (A11y)

PF-003/004 keyboard focus-visible links, selector accessible name, skeleton/status and error role, motion-safe transitions retained. Catalogs now contain source labels and dynamic message placeholders; not wired to UI. Verify actual keyboard focus, screen-reader chart alternatives, AA contrast, long labels, seven widths and 200% zoom; no certification. Existing chart hardcoded palette and dark mode remain. Theme contract lists actual source tokens and gaps.

## 12. Background Tasks & Realtime Events

None supplied. No polling, timer, socket, or event subscriptions authored. No invented realtime events. 15-second delay exists only in test scenario.

## 13. Feature Flags & Tenant Settings

No verified feature flag/tenant settings contract in existing dashboard. No new flags or hardcoded auth grants. Host integration must supply trusted identity and route authorization before canonical activation.

## 14. Cache Invalidation & Consistency

No live server cache or persistence repair in PF-005. Existing hook uses local reads; state changes remain same. Test keys isolate scenario and all identity dimensions; test caller must own isolated QueryClient, reset between scenarios, cancel before reconfigure and clear on unmount. Actual transport serialization/harness lifecycle pending PF-006. Cannot claim host logout cache clear, refresh consistency or transaction correctness.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

PF-EX-001 temporary compatibility expires at verified PF-114 review. Keep all 87 existing route paths and 79 historical Admin additions. Current service and wrappers kept. Direct existing route import removes one forwarding hop and ts-nocheck, same server/client behavior. Do not delete wrappers, service, old routes, or parallel Admin tree until branch-wide reference closure, parity and explicit cleanup approval. Revert this packet via separately approved normal corrective commit; never force reset. Risks: stale client identity, storage access exceptions, case-sensitive Paid, UTC month vs locale, fabricated trends, maintenance-as-vacant, unscoped wallets, nonverified chart palette and query schema not yet production-bound.

## 16. Test Coverage Map & Quality Gates

PF-003/004 synthetic JSX comparisons (selected/empty/loading/unavailable states, seven executive links, two chart configs/series, cards, corrected CTA). PF-005 executable fixture formula/identity checks and synthetic Zod/MSW boundary checks only, documented in external checkpoint verification. Real React, Zod, MSW, Next build, Vitest, Playwright, actual browser contrast/responsive and backend execution remain NOT_EXECUTED. PF-006: harness, bootstrap, integration and mirror E2E (four reserved paths) must exercise both existing presentations, scoped reads, all six states, cancel/retry, invalid envelope, negative and zero values, locale catalog behavior, and actual host chart behavior. Do not report unrun tests as passes.

## 17. Architecture Exceptions (ADRs)

PF-EX-001 approved: legacy shared service/context/session imports and wrappers temporarily retained for safe relocation. No new permanent barrel. Catalogs are staged, not runtime-bound, because Main, ExecutiveView, StatCards, hook and boundaries not in PF-005 allowlist. Host stubs module-scoped rather than ambient alias shadowing: real tsconfig includes all TS files, so actual import resolution via scoped adapter/harness remains open. No scope expansion or new route. Schema and independent projection support testability; no artificial file solely to satisfy G3.

## 18. Known Contract Gaps & Bug Log

| Finding | Status |
|---|---|
| Actual API and authorization | CONTRACT_MISSING |
| 14 legacy API handlers placeholders | OPEN |
| Shared OwnerDashboard service and properties consumer | OPEN; kept |
| Production Zod/response/cache/query and complete typed data | OPEN |
| Demo seeding, browser business persistence and forged session | OPEN |
| Global wallet sum, estimated history, staff proxy, maintenance vacancy, invoice status and UTC period | OPEN |
| Executive hardcoded sample metrics | DISCLOSED, NOT REPAIRED |
| Complete EN/HI runtime localization, dynamic labels/number formats | OPEN |
| Canonical leaf route, complete root quarantine and aliases | OPEN |
| Full importer graph: min 11 external files/16 edges/7 targets from B02 V2 | OPEN; no full branch-wide scan |
| Final domain purity and leaf qualification | OPEN |

## 19. Rule Compliance Checklist (35+ Verification Items)

Source-level evidence only; partial means not compliant for final release.

| Item | Result |
|---|---|
| 1 Owner namespace | Retained |
| 2 Canonical candidate directory | Present |
| 3 Single final route tree | Open |
| 4 Domain root quarantine | Open |
| 5 Leaf file prefixes | Present on new files |
| 6 No added nested submodule | Verified scope |
| 7 G1 navigation | Existing URLs retained |
| 8 G2 lifecycle | Synthetic only |
| 9 G3 5–20 source count | Six preliminary qualifying files |
| 10 G4 standalone | Harness pending |
| 11 G5 backend lifecycle | Missing |
| 12 No new barrel | Source verified |
| 13 Direct absolute imports | New code verified |
| 14 Zero sibling/host business imports | Existing temporary exception |
| 15 Source file ceiling | New code within limit |
| 16 Central route config | Partial, executive still literal |
| 17 Verified HTTP API config | Missing |
| 18 Canonical envelope | Test only |
| 19 Strict schemas | Authored, actual Zod unrun |
| 20 Scoped query key | Test only |
| 21 TanStack v5 server lifecycle | Open |
| 22 Auth and permissions | Backend missing |
| 23 CSRF/idempotency | No dashboard mutations, host open |
| 24 PII masking | Test safe, production open |
| 25 Zero business persistence | Legacy violation |
| 26 No secrets | New sources contain none |
| 27 Async states | Partial source coverage |
| 28 Semantic tokens | JSX partial; chart open |
| 29 No forbidden bg opacity | PF-004 static verified, actual CSS open |
| 30 Motion and focus | Partial source verified |
| 31 WCAG AA | Unverified |
| 32 Responsive and zoom | Unverified |
| 33 EN/HI | Catalogs staged only |
| 34 Locale number/date formatting | Partial/open |
| 35 MSW fixtures and six scenarios | Authored, runtime open |
| 36 All displayed live fields from source | Executive sample violation disclosed |
| 37 Host stubs | Typed inventory only; ambient portability open |
| 38 Standalone test and E2E | PF-006 pending |
| 39 Documentation trio | Authored, runtime evidence outstanding |
| 40 Actual tsc/lint/build | Unverified |
| 41 Scope/rollback | Exact reservations, no cleanup |
| 42 RBG/final release freeze | Open |

## 20. Standalone Run, Mock & Test Harness

No harness route or host config is created by PF-005. Do not run mock data through existing production route. With real dependencies in approved disposable test host, PF-006 must implement `tests/harness/OwnerDashboardOverviewHarness.tsx` and `bootstrap.ts` and `tests/owner_dashboard_overview.integration.test.tsx`. Use exported synthetic scope A or B, selection `all` or owned fixture ID, `createOwnerDashboardOverviewHandlers(scenario, request)` and `ownerDashboardOverviewMockQueryOptions(request, scenario, interceptedFetch)`. Test origin is reserved `.invalid`, no real endpoint; mock request exact query identity; MSW start/close and serialized changes belong to harness. No real login credential is required or supplied for isolated test; adapt legacy getSession in test only. On a host with dependencies installed run `npx tsc --noEmit`, `npm run lint`, `npm run build`; once PF-006 exists run `npx vitest run src/app/frontend_owner/owner_dashboard/dashboard_overview/tests/owner_dashboard_overview.integration.test.tsx`. Existing Playwright config uses `./e2e`, so mirrored `playwright_E2E` requires isolated config/runner before execution. Do not claim these commands succeeded until actually executed.

## 21. Module Portability & Host Integration Guide

Copying this leaf alone is not yet sufficient to run it. Required host aliases: property context, OwnerSession, OwnerDashboard metrics service; actual React/Next/ApexCharts/lucide, Zod and MSW dependencies; globals.css; legacy route wrappers and safe host auth. `host-stubs.d.ts` declares structural subset only, not ambient replacements. Use scoped test adapters in isolated harness to implement that contract, never global dummy production definitions. Verify real routes, provider lifecycle, true backend endpoint/envelope and scoped auth before connecting; no production fallback. Preserve old service until external consumers addressed. Gate strict portability separately from source packaging.

## 22. Deliverables & Version History (8/8 Portability Score)

PF-003 extracted executive; PF-004 extracted operational view/cards/hook/config and repaired existing boundaries; PF-005 adds source-backed test projection, Zod schema, fixture scopes/handlers/scenarios, host contract inventory, EN/HI catalogs, direct existing operational route import and docs trio. Six preliminary executable source files (3 components + hook + types + schema); no fake business files, no new active route. Physical leaf 16 files after PF-005. Strict portability not established: zero final certification because existing host/legacy dependencies remain, standalone runtime unrun, real backend missing. Five gates: G1 current routes retained; G2 synthetic only; G3 count in range only; G4 harness pending; G5 missing. RBG closure remains open; approval and actual evidence required for final cutover. Canonical rule sweeps and verification evidence are checkpoint reports, not release certification.

## RBG-S22A — Legacy dashboard aggregate internal separation
Baseline: 9ea6ecf2bf03eb468803066bf230394769d0fae5. Existing public `owner_lib/owner_api/OwnerDashboard.ts` remains the actual service (not a facade): public dashboardApi.getOwnerMetrics signature and OwnerDashboardMetrics interface remain exact, with property selection, zero-result branch, browser storage reads/filters, occupancy/operational calculations, net profit/yearly projection and final return assembly retained. No public type re-export or service relocation. The original public interface and existing standalone overview projection are structurally identical and both retained to preserve existing contracts; new helper-specific types use the existing leaf projection, not a duplicate full metric interface.

- `owner_dashboard_overview_utilities/OwnerDashboardOverviewFinancialMetrics.ts`: exact revenue and expense calculation blocks, including UTC current-month acquisition, status case handling, numeric coercions, category inclusion and ordering. Called at original execution points; expense storage read remains between revenue and expense computations.
- `owner_dashboard_overview_utilities/OwnerDashboardOverviewProjections.ts`: exact chart/table projection block, including Jun/Jul/Aug estimates, fallback planned beds, dummy room mapping, original enquiry sort and date localization, row limits and fallback strings.
- `owner_dashboard_overview_types/OwnerDashboardOverviewAggregationTypes.ts`: local helper return subsets and minimal property input contract, derived from existing leaf metrics projection where applicable.

Original storage dependency and access order, unused payment read, unscoped wallet proxy, staff-count dummy, vacancy semantics, zero shape, all 20 metrics and existing consumer imports remain unchanged. No new validation, corrections, authorization, persistence, API/MSW wiring or route change. Prior PF-EX-001 public-path exception remains; this is bounded internal separation, not standalone qualification or exhaustive consumer closure. Source-only reconstruction and Git tree comparison; runtime/build/backend/security/CI excluded.

## RBG-S22K — Remaining dashboard-specific KPI logic
- `owner_dashboard_overview_utilities/OwnerDashboardOverviewEmptyMetrics.ts` owns the original zero-result shape with freshly allocated arrays; the service retains its early return before any related collection reads.
- `OwnerDashboardOverviewOperationalMetrics.ts` owns the exact occupied/vacant counts, Math.round percentage and room/bed totals, original staff-count dummy and unscoped wallet-balance proxy, plus separate complaint count called at the original pre-staff-read point. No new attendance query, wallet scope, numeric coercion or status translation.
- Existing `OwnerDashboardOverviewFinancialMetrics.ts` gains only the original net profit and yearly projection block. Existing S22A revenue/expense calculations and chart/table projections remain exact; helper return types are subsets of the existing leaf metrics projection.
- Original property selection and all storage read/filter ordering remain in OwnerDashboard, including unused PAYMENTS read, current-month acquisition between invoice/payment and expense reads, complaint count before STAFF read, and final assembly. Public OwnerDashboardMetrics/dashboardApi, actual Properties Directory consumer, Overview hook/cards, host contract, routes, samples and tests remain unchanged. No other domain lifecycle relocation. Exact inverse reconstruction checked against `d300fb29815d6aa2a5a8cb206e48ac90be5ae3e6`; no runtime, build, backend, security audit or CI verification. Existing PF-EX-001 and portability blockers remain.
