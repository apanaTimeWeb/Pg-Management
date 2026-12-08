---
feature: admin_dashboard_overview
owner_role: owner
module_version: 1
api_contract_source: normative-rules; source-backed UI projection only
last_verified_date: '2026-12-08'
last_verified_commit: b61bde32e98d35f697493f5d89c7dce4a9008ce1
documentation_status: current-local-staging
portability_score: '1/8 verified; 7 open'
---
# Dashboard Overview — Feature Map (22 canonical sections)

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)
The PG owner uses this read-only dashboard to understand accommodation occupancy, admission activity, collections, expenses and operational issues across authorized properties. The Overview presents selected-scope KPIs, pipeline and actionable alerts; the Executive view combines consolidated finances with selected-scope health, trends and operating cards. The user can switch views and choose all or a permitted property in a verified host; presently these interactions are available only via isolated test fixtures. The leaf does not create admissions, collect rent, modify property records, change credentials or process transactions. Admin is a UI namespace, not a new authentication role; the staging root denies every request.

**Ownership/system context:** PG owner (`owner`); server aggregate endpoint, actual database tables and background jobs are unverified. Legacy browser collections (properties, rooms, beds, invoices, expenses, complaints, staff, enquiries, wallets, users) are evidence for UI fields, not authoritative database tables. Legacy API prefix `/api/v1/owner` is not an endpoint contract.

**Dependency manifest:** React local state and TanStack Query v5; Zod strict mock DTO schemas; `Intl` locale formatters; Tailwind semantic host CSS. No Zustand, form library, live auth or mutation provider currently consumed. Leaf folders: `api/` blocked client + query keys; `types/` DTOs; `schemas/` envelope/identity validation; `config/` route intent; `contracts/` no invented host types; `components/` four UI files; `hooks/` blocked hook; `locales/` EN/HI; `mocks/` fixtures/handlers/scenarios; `tests/` harness + tests; root route/error/loading + docs trio. No shared business folder.

**External dependency contracts:** zero application-infrastructure imports in leaf production code. Host must supply React, Next App Router, TanStack `QueryClientProvider`, CSS tokens, JSON/`@/` alias; tests additionally require MSW v2, Zod, React DOM, next-themes, Vitest/jsdom/testing-library and Playwright. Future trusted host must deliver an authorized `AdminDashboardOverviewRequest` (tenantId, branchId or null, userId, property selection, reporting month) and validated read model; current interface is not authentication. No sibling business dependencies. No claim that backend contracts match these DTOs.

## 2. Screen Inventory & Component Responsibility Map
All rows target `/frontend_admin/admin_dashboard/dashboard_overview` (no nested capability). All reads require a currently missing real aggregate endpoint; test-only request is GET `https://dashboard-overview.test.invalid/read-model`.

| Screen/section | Component | User purpose | Data/status |
|---|---|---|---|
| Property header and selector | Main/Content | choose authorized property or all | request + properties; test only |
| Overview KPIs | OverviewView / MetricCard | students, beds, receipts, expenses | admission + metrics; partial |
| Pipeline and recent activity | OverviewView | inspect enquiries/verification/check-in | nullable; no fabricated records |
| Action required | OverviewView | see complaints, overdue, check-outs | nullable details; routes disabled |
| Executive health and quick actions | Main/ExecutiveView | read heuristic and navigate eventually | derived score; actions disabled |
| Consolidated financial summary | Main/ExecutiveView | profit, margin, receipts, expenses, annual revenue | verified fixture arithmetic only |
| Charts | Main/ExecutiveView | compare expense categories and collected/pending periods | labelled proportional bars, not legacy Apex donut/area |
| Operational drill-down | Main/StatCards | occupancy, vacant beds, dues, issues, rooms, properties, staff, mess | selected snapshot |
| Occupancy/list summaries | Main/ExecutiveView | property capacity, defaulters, vacant beds, enquiries | masked, limited summaries |
| Empty/error/timeout/auth | EmptyState, error.tsx | understand restriction or retry | UI-only, no fake login |
| Loading | Main/DashboardSkeleton, loading.tsx | loading placeholder | no stale metrics |
| Route entry | page.tsx | mount Main only | B06 layout denies; B07 hook blocks |

Components: `AdminDashboardOverviewMain` is route-safe orchestrator; `AdminDashboardOverviewContent` is controlled UI seam; `AdminDashboardOverviewOverviewView` renders Overview; `AdminDashboardOverviewStatCards` owns typed card presentation and formatters; `AdminDashboardOverviewEmptyState` owns localized restrictions and contextual retry. No component calls backend directly.

## 3. Navigation Contract & User Flows
1. In isolated harness, default ACTIVE_RECORDS → Overview → Executive summary button → view changes locally, no sibling route. 2. Choose property A/B/all → new query identity → loading, old snapshot hidden → scoped read, separate consolidated read → validate both before rendering. 3. Select 500/504 scenario → error/timeout → Retry repeats same request; changing scenario to ACTIVE_RECORDS recovers. 4. Actual route → B06 `notFound()` before protected content; B07 Main returns blocked if mounted independently. No URL parameter unlocks it.

Logical integration only (planned route constants, no executable links): new admission → students_admissions pending; collect rent/view finance → finance_billing rent; complaints → maintenance_complaints; dues → finance_billing dues; notice period → students_directory on_notice; audit → reports_audit_logs; available beds → accommodation_beds available; add student → students_directory; notices → communication_notices; reports → reports_analytics; Tax & Compliance legacy intent → finance_accounting reports (product confirmation needed); first property → accommodation_properties/create. No sibling imports; destination readiness, scope transfer and alias registration deferred. Overview/Executive are local state, not deep-link tabs; persisted view selection not claimed.

## 4. API Contract & UI Data Requirements
| Function | Method/endpoint | Input | Return |
|---|---|---|---|
| getAdminDashboardOverview | none; endpoint null | request, optional AbortSignal | rejects CONTRACT_MISSING |
| deriveAdminDashboardOverviewHealth | pure, no HTTP | selected + consolidated | score/grade or null |
| deriveAdminDashboardOverviewProfitMargin | pure | snapshot | rounded percentage or null |
| adminDashboardOverviewMockQueryOptions | GET reserved .invalid test URL | fixtureRequest JSON, injected fetch, scenario, signal | parsed snapshot/null or typed mock error |

Strict test envelope: `{success:true,requestId,message,data:Snapshot[],meta:{total,request}}` or `{success:false,requestId,message,data:null,errorCode,statusCode}`. Data array max 1. Not production ApiResponse. HTTP/envelope status must agree; meta total and scope echo checked. Test-only schema; no invented live `apiFetch` call. All real API requirements are CONTRACT_MISSING.

| UI fields | Test response path under data[0] | Source IDs | Availability / fallback |
|---|---|---|---|
| Header scope/name/location/month | request, properties[].id/name/location | 022,061,088 | required; location nullable |
| Properties/rooms/beds, occupied, vacant, occupancy | metrics.totalPGs,totalRooms,totalBeds,occupiedBeds,vacantBeds,occupancyPercent | 061,062,088,114 | counts required; occupancy nullable |
| Collections, pending, expense, net | metrics.thisMonthCollection,pendingRent,totalExpenses,netProfit | 022,061,062,088,114 | required fixture; financial definitions unverified |
| Annual revenue, staff, mess | metrics.yearlyRevenue,staffPresent,messRevenue | 088 | nullable — |
| Category and trend chart | metrics.expenseBreakdown[],collectionVsPending[] | 061,088 | trend nullable; actual histories missing |
| Complaints / property occupancy | metrics.openComplaints,occupancyByProperty[] | 022,061,088 | required fixture |
| Unpaid / vacant / enquiries | metrics.defaulters[],vacantBedsList[],latestEnquiries[] | 088,114 | names/rooms nullable, names masked |
| Students, additions, expected, dues | admission.activeStudents,newStudentsThisMonth,expectedRevenue,pendingDues | 022,114 | nullable; fixture active/expected/dues only |
| Pipeline / activity | admission.newEnquiries,pendingVerification,readyToCheckIn,recentAdmissionActivity[] | 022 | nullable; activity name masked |
| Alerts | admission.overduePayments,upcomingCheckouts,unresolvedComplaintsDetail,overduePaymentsDetail,upcomingCheckoutsDetail | 022,114 | nullable; overdue fixture only |
| Health & margin | derived functions above | 061 | null when invalid scope/undefined denominator; not risk or accounting truth |
| CTAs, labels | route config + EN/HI | 001,022,061,064,202 | static; disabled |

## 5. Query Key Registry & Server State
`ADMIN_DASHBOARD_OVERVIEW_QUERY_KEYS.overview(request, environment)` = `[admin_dashboard_overview,environment,tenantId,branchId,userId,overview,month,selection.kind,propertyId-or-null]`; mock options append scenario. Blocked key is `[admin_dashboard_overview,production,blocked]`. B07 uses skipToken, enabled false, retry false; cached data never returned. Harness uses dedicated QueryClient, staleTime/gcTime 0, no automatic retries, focus/reconnect refetch disabled. No placeholder data; explicit loading on fetch. Future verified host must decide production stale/gc policy, clear tenant/session cache on scope/logout, and reconcile only authoritative responses.

## 6. Mutation Inventory & Lifecycle Operations
Zero state-changing HTTP calls; UI controls only change view/property/locale/scenario or refetch. New Admission, Collect Rent, Add Student, Create PG and other domain CTAs disabled until target contract and authorization exist. No optimistic money changes. Any later destination mutation needs server RBAC, CSRF, transaction semantics, UUIDv4 Idempotency-Key, deduped toast and authoritative query invalidation in owning leaf; no Dashboard mutations inferred.

## 7. Permissions and Role Rules
Required business role `owner` from server-verified session, not client `admin` enum. Server must resolve tenant/owner profile distinction, assigned property scope, permission to read aggregate financial/student data, expiry and forced password workflow; no verified endpoint exists. B06 server `notFound`, B07 blocked hook/direct API, B08 rejects mismatched snapshot identity. These are containment only. No fake session provider or login. Mask names in all list summaries; no raw backend error. Security review/CODEOWNERS not verified; backend enforcement required, not verifiable from frontend.

## 8. State Ownership & Architecture Flow
Route → Main → blocked hook → no data. Isolated harness → dedicated QueryClient → serialized MSW handler → strict envelope → Content → local view/property components. Harness owns selected property/scenario/locale; Content owns transient view. Test identity fixed, no stored business entities; next-themes stores only `dashboard-test-theme` preference. No shared global cache or legacy property context. Host scope reset/logout still unintegrated.

## 9. Offline, Loading, Empty, and Error States
| State | UI |
|---|---|
| Loading | reserved cards/sections, aria-busy; no prior data |
| Empty all | dedicated empty state, disabled create PG |
| Empty property | back to all callback |
| 500 | localized error and retry |
| 504 | 15s MSW delay then timeout + retry |
| 401 / 403 | session-expired / permission restriction guidance; no fake redirect |
| Blocked | contract-missing unavailable, no business data |
| Partial | en-dash for null, actual zero shown; empty chart/list distinguished |
| Offline / malformed | generic localized error, no offline persistence; offline-specific indicator not implemented |
Framework error hides raw exception and calls reset; loading uses skeleton. CLS and browser state verification pending.

## 10. Security and PII Rules (Data Masking & Guards)
Fixture IDs and names synthetic, no original contacts/passwords; `maskedName` hides non-null person names (null → dash). Room/bed/property and aggregate amounts remain sensitive, require backend field-level authorization. Text detail fields require backend PII sanitization, as local UI does not scrub arbitrary detail strings. Scope echo alone cannot authenticate. No local/session storage for business data, tokens, unsafe HTML, arbitrary live fetch or secrets. Real server audit, SCA, CSRF and auth tests remain open.

## 11. Accessibility Requirements (A11y)
Property select has label/id; view buttons aria-pressed, explicit labels; errors/permission alerts use roles; skeleton aria-busy, motion-safe pulse; chart numeric labels independent of color; disabled controls explain unavailable status. Read-only tables use matching header counts and horizontal region overflow. Verify keyboard, focus, contrast, long Hindi strings, seven viewports, 200% zoom with actual browser; not certified. No dialogs or destructive controls in leaf.

## 12. Background Tasks & Realtime Events
No background worker, socket, poll, queued job, toast or notification delivery in leaf. MSW service worker is test infrastructure only. Backend events for aggregates, cache invalidation and audit updates require source contracts; no event names invented. Refresh is manual in test.

## 13. Feature Flags & Tenant Settings
No production feature flag can bypass containment. Navigation readiness remains false in B06. Explicit report month in request; fixture 2024-08, INR and UTC date formatting only; canonical tenant currency/timezone and next-intl bridge unverified. Test language toggles EN/HI independent of host locale.

## 14. Cache Invalidation & Consistency
Production never returns cached data. Test query keys separate environment, scenario and complete scope; dedicated client, gcTime 0 and no placeholder data. Scope changes hide both pending snapshots; exact scopes checked again at presentation. Serialize handler installation and body reading to avoid one exact-scope handler rejecting another concurrent request. Future authorized session changes require cancel/remove scoped cache and host integration tests; no mutation invalidation target active.

## 15. Migration, Rollback & Edge Cases (AI Warnings)
Do not reproduce legacy demo sign-in, wallet sum, dummy staff/room, fabricated three-month trends or hardcoded admission numbers. Legacy net profit is paid invoice totals minus recorded expenses, not reconciled cash/accounting truth. Health heuristic uses selected occupancy/complaints plus consolidated pending rent; do not silently change weighting. All selection must not auto-switch to first property. Preserve zero versus null, no artificial dates except explicitly fixed test period. B08 caps summary rows at five, categories/occupancy at 50 and trends at 12; full browse/pagination and index-key cleanup require future approved revision. Rollback B09 by removing exactly seven added local paths; leave B06–08 bytes and all 223 legacy files intact. No GitHub ref updates or deploy.

## 16. Test Coverage Map & Quality Gates
| Test | Coverage | Status |
|---|---|---|
| B06–08 reproducible scripts | baseline allowlists, hashes, fixture arithmetic, mock envelope shapes, synthetic UI and scope | rerun 11+13+14 pass; not actual React/MSW |
| integration.test.tsx | real MSW node server, six scenarios, 15s timeout, retry requests, property switches, both views, Hindi, null/zero, masks, Zod, stale cache/foreign scope, production API rejection | authored; runtime unavailable |
| mirrored E2E | disposable preview both views and six scenarios, 7 widths/EN/HI, staged Next denial | authored; browser and host unavailable; explicit opt-in URLs |
| harness | dedicated worker/client and scenario selector | authored; not mounted here |
Stress tiers 10/100/500+ are not implemented: fixed 2-property seed and bounded summaries; require approved fixture extension and actual performance testing. Real package typecheck/lint/build, accessibility and browser metrics pending.

## 17. Architecture Exceptions (ADRs)
| Decision | Rationale / approval |
|---|---|
| B05-EX-001 staged structural-first | user approved sequencing only, no security waiver |
| two legacy pages → two local views | B08 choice; review visual parity and deep links |
| proportional bars rather than Apex donut/area | dependency/lightweight change; review visual equivalence |
| local EN/HI dictionary | temporary until canonical next-intl; not certified |
| explicit disposable harness and serialized MSW | exact-scope handlers fixed by B07; no production preview route or additional repository path |
| mirrored E2E separate testDir | pinned config only ./e2e; temporary config outside tracked scope |

## 18. Known Contract Gaps & Bug Log
G5 aggregate contract missing; owner/tenant/property identity, session, logout, forced-password, cache lifecycle, financial semantics, admissions and alert data unresolved. B02 ledger: 14 placeholder API handlers; minimum 11 external dependent files/16 edges; full Superadmin and dynamic/transitive references incomplete. B06 deployment isolation/effective branch permission unresolved. B08 local status labels/index keys/flat locale shape differ from canonical rules; preserve now and request revision. G4 browser worker asset and config not in approved paths; test runtime unavailable. Host provider still demo-seeds; no integration until repaired. No claim of all legacy routes equivalent.

## 19. Rule Compliance Checklist (35+ Verification Items)
Legend: checked = verified narrowly at source level, not release; unchecked = open or not applicable as specified.
- [x] Leaf at depth one; no nested capability.
- [x] 9 counted business source files (G3 within 5–20).
- [x] Local source import firewall; no cross-role business imports.
- [x] Role-prefixed filenames except framework/harness bootstrap conventions.
- [x] No raw color literals in production JSX (static scan).
- [ ] Canonical Zustand policy reviewed; local view state only.
- [ ] Inline UI types/helpers and state extraction reviewed; existing files frozen.
- [x] Route-only page, client Main.
- [x] Leaf loading/error and parent not-found present.
- [x] Named route config; endpoint null.
- [x] 22 canonical section headings.
- [ ] Real backend messages/ApiResponse and toast policy unverified.
- [ ] Actual integration suite run.
- [ ] Form library/validation N/A (no forms/mutations).
- [x] No client secrets in staged leaf source scan.
- [ ] Environment/host configuration validation.
- [ ] Critical observability wired.
- [ ] Clickable rows N/A (read-only summary).
- [ ] Async button width/double-click behavior not browser verified.
- [ ] Full browse/pagination/virtualization beyond bounded summaries.
- [x] No barrel exports.
- [x] Forbidden contract present.
- [ ] Canonical masking utility integration; local masking only.
- [x] No production console logging.
- [x] Dedicated empty state source.
- [ ] Index keys on summary lists reviewed/replaced if reorderable.
- [ ] Seven browser viewports verified.
- [ ] 200% zoom and long translations tested.
- [ ] Actual header/cell parity DOM test.
- [ ] Destructive confirmation N/A.
- [x] Verb-named blocked API.
- [ ] Actual package typecheck and ESLint.
- [ ] SCA/secrets full repository scan.
- [x] Module-owned fixtures, handlers, six scenarios authored.
- [ ] Real mock field/response parity verified.
- [ ] Standalone harness mounted successfully.
- [ ] Global MSW bootstrap isolation tested in host.
- [x] No parent/sibling imports in production leaf.
- [ ] All Five-Gates qualified.
- [ ] Independent ZIP execution proved.
- [ ] CODEOWNERS review.
- [x] Null vs zero formatter synthetic check.
- [ ] Canonical displayValue/next-intl bridge.
- [ ] Unsaved changes N/A (read-only).
- [x] Locale currency/date formatter source and synthetic checks.
- [ ] Toast stable IDs N/A (no toasts).
- [ ] Mutation idempotency N/A (no mutations).
- [ ] Debounced search N/A (no live search).
- [ ] Web vitals and gzipped bundle measured.

## 20. Standalone Run, Mock & Test Harness
Primary route: `/frontend_admin/admin_dashboard/dashboard_overview` is locked. No credentials; fixture tenant `fixture-tenant`, user `fixture-user`, branch null, properties fixture-property-1/2, month 2024-08. Scenario selector ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT (15,000ms), UNAUTHORIZED_401, FORBIDDEN_403. Test language selector en/hi. Harness uses actual `setupWorker` browser or `setupServer` integration, no global host seed. Only mount in isolated local host. No preview route in app.

After extracting B06–09 onto a disposable copy of pinned repo (never existing working tree), install approved lockfile dependencies (`npm ci` if lockfile present). Run `npm run test -- src/app/frontend_admin/admin_dashboard/dashboard_overview/tests/admin_dashboard_overview.integration.test.tsx`. For isolated browser preview use a disposable Vite project with approved installed dependencies, `@` alias to copied `src`, React plugin, Tailwind v4 processing of copied host globals.css, and HTML `div#root`. Generate worker in disposable `public/` via `npx --no-install msw init public/`; entry imports globals.css and `mountAdminDashboardOverviewHarness` from `@/app/frontend_admin/admin_dashboard/dashboard_overview/tests/harness/bootstrap` then calls it with `document.getElementById('root')!`. Run `npx --no-install vite --host 127.0.0.1 --port 4173`. These disposable scaffold files/assets are not included in the seven tracked paths. Exact browser host setup still needs validation.

Pinned Playwright config discovers only ./e2e. In disposable repo copy create temporary `playwright.dashboard.local.config.ts` with `import {defineConfig} from '@playwright/test'; export default defineConfig({testDir:'./playwright_E2E/frontend_admin_e2e/admin_dashboard/dashboard_overview',use:{browserName:'chromium'},workers:1});`. Install approved browser (`npx --no-install playwright install chromium`) if missing. With preview running and separate staged Next host at localhost:3000 (`npm run dev`), run `DASHBOARD_HARNESS_URL=http://127.0.0.1:4173 DASHBOARD_APP_URL=http://127.0.0.1:3000 npx --no-install playwright test -c playwright.dashboard.local.config.ts`. Missing URL skips respective tests, not pass; inspect counts. Delete disposable config/worker/project afterward. Do not change tracked root config or enable preview in production. Browser worker starts with unhandled requests error; do not share MSW with other features.

## 21. Module Portability & Host Integration Guide
1. Copy complete B07–09 leaf plus mirrored E2E into disposable host with exact alias and dependencies; parent B06 lock stays unchanged for app test. 2. Mount only Content via isolated harness; do not register operational route/sidebar readiness yet. 3. Align semantic tokens, verified session/tenant identity, property scope, real aggregate schema, locale and cache lifecycle; require security review and approved future write scope. 4. Execute real integration, scenario delay/retry, browser responsive, full host typecheck/build, backend authorization and parity before enabling or deleting legacy. Host contracts not faked via ambient stubs. Standalone runtime proof not yet available.

## 22. Deliverables & Version History (8/8 Portability Score)
Strict verified score 1/8 (source firewall only); authored artifacts are not runtime evidence.
- [ ] ZIP self-sufficiency runtime proved (scaffold/dependencies missing).
- [x] Zero cross-module business imports (source check).
- [ ] Mock parity and scenario completeness runtime proved (six authored).
- [ ] Standalone harness mounted.
- [ ] Full token integrity incl contrast/magic-size review.
- [ ] Loading/empty/error states actual DOM verified.
- [ ] Mutation safety verification N/A for read-only leaf; no full score credited.
- [ ] Seven responsive breakpoints actual browser verified.

| Version | Date | Changes |
|---|---|---|
| B07 | 2026-12-08 | 10 data/contract files, unavailable production contract |
| B08 | 2026-12-08 | 9 UI/route files, two views, localized states |
| B09 | 2026-12-08 | 7 docs/harness/test paths, conditional acceptance remains open |

Source evidence (pinned): IDs 001 OwnerI18n; 022 dashboard/page; 059/060 error/loading; 061 Main; 062 StatCards; 063 owner_dashboard/page; 064 owner_dashboard/url_config; 088 OwnerDashboard service; 114 owner_mock_seed; 202 owner_url_config. B03 traceability, B04 exact manifest and B06–08 checksum reports are controlling inputs. G1 source route structure verified (host disabled), G2 local lifecycle design only, G3 9 files verified, G4 authored/unexecuted, G5 missing. No qualification, RBG closure or release claim.
