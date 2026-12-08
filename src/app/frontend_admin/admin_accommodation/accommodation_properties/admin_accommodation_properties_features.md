---
feature: "admin_accommodation_properties"
owner_role: "owner"
module_version: 1
api_contract_source: "normative-rules; CONTRACT_MISSING for production"
last_verified_date: "2026-12-08"
last_verified_commit: "b4c4390dc2c37b5d22d16109da8918da8ad71766"
documentation_status: "conditional staging; runtime not verified"
portability_score: "1/8"
---

# Accommodation Properties — Feature Map (ALL 22 CANONICAL SECTIONS)

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)
The property capability consolidates the owner's branch directory, detail, new-property form, public information and seasonal pricing controls. The frontend namespace is Admin; business role remains `owner`, not an inferred Admin claim. A future authorized owner can browse properties and quota, inspect room/bed metrics, create a property with optional provisioning, edit public information and manage pricing rules. Today only isolated read-model presentations and local drafts exist; all production routes and operations deny access. Room/bed CRUD, subscription billing, staff lifecycle, audit storage and platform owner management belong elsewhere and cannot be imported.

- Backend microservice, API base, authoritative tables, queues: `CONTRACT_MISSING`; legacy browser-storage keys PROPERTIES, ROOMS, BEDS, SUBSCRIPTIONS, PRICING_RULES, AUDIT_LOGS are evidence of UI obligations, not database contracts.
- Dependency manifest: React controlled state; TanStack Query v5 disabled production query / isolated test query; Zod v4 strict schemas; next/navigation denial; semantic Tailwind classes, native HTML; next-themes test provider. RHF, Zustand, next-intl not integrated here. No host business service or infrastructure alias dependency; `contracts/host-stubs.d.ts` deliberately exports nothing. Host must provide verified `AdminAccommodationPropertiesScope` (tenantId, branchId|null, userId, ownerId separately), capability permissions and server API.
- Directory: `api/` blocked operations and keys; `schemas/`, `types/` provisional read models/drafts; `config/` inactive routes/null endpoints; `components/` eleven local presentations; `hooks/` blocked hook; `locales/` two 261-key catalogs; `mocks/` fixture/handler/scenario; `tests/` integration/harness; three route entries and loading/error; documentation trio. Mirrored Playwright lives outside leaf. No barrel, parent common or sibling business imports.

## 2. Screen Inventory & Component Responsibility Map
Route base R = `/frontend_admin/admin_accommodation/accommodation_properties`; all routes inactive. The following components are standalone seams, not live screens.

| Screen / component suffix (AdminAccommodationProperties…) | Planned entry | Purpose / data source | Status |
|---|---|---|---|
| Main / DirectoryContent | R | Cards, property/bed/building KPIs, quota; list snapshot | Staged |
| DetailsMain / DetailsContent | R/[id] | Address/type/status, actual/planned capacity, rules, amenities, masked managers, pricing summary | Staged |
| CreateMain / CreateContent | R/create or directory local draft | Five step wizard, quota, discard, validate | Local draft |
| CreateBasicInfo | wizard | Name/slug/type/code/description, labels/errors, suggestion | Local draft |
| CreateLocation | wizard | Address/city/state/pincode/landmark/contact/email/links | Local draft |
| CreateConfig | wizard | Floors/buildings/planned beds, gate/visitor, notice/deposit/rent/mess, room counts | Estimate only |
| CreateAmenities | wizard | 18 legacy vocabulary options | Local draft |
| CreatePhotos | wizard | Comma-separated URLs, disabled logo/photos upload | Local draft |
| InformationView | R?view=information | Name/address/timing/house rules/contact/social/branding/agreement; detail snapshot | Redacted local draft |
| PricingRulesView | detail internal view | Seasonal rules, month/type/signed value; detail snapshot | Local draft |
| EmptyState | all | blocked/loading/empty/error/timeout/401/403 | Staged |
| loading.tsx / error.tsx | framework boundaries | Skeleton and retry/reset; generic message | Staged |

No main API call is available: getAdminAccommodationProperties throws CONTRACT_MISSING. Isolated harness uses test-only list/detail read model.

## 3. Navigation Contract & User Flows
Legacy 147 and 206 map to R, 136 to R/[id], 145 to R/create, 205 to R?view=information. Planned retirement batches respectively 144/148/143/144/148; no alias or retirement now. All three page.tsx entries and role layout call notFound; no active registry route. Do not infer scope from URL.
- Directory → open local creation draft → basic/location/config/amenities/photos → validate local draft → discard/keep editing. Next validates current group; direct step tabs can bypass group until full validation. Create disabled, no success toast.
- Fixture detail switch via harness (not production nav) selects explicit property ID. Read view validates request; information and pricing draft keys include tenant/branch/user/owner/property/updatedAt. Local edit/validate/discard; no save or pricing mutation. Detail still displays a B12 read-only pricing summary (stale wording about next packet needs later correction).
- Errors: retry isolated test query for 500/504; 401/403 display guidance, no fake login redirect. Host must implement verified sign-in/session lifecycle.
- Planned zero-import integration: rooms `/frontend_admin/admin_accommodation/accommodation_rooms`, team `/frontend_admin/admin_staff/staff_directory`, subscription `/frontend_admin/admin_finance/finance_subscription`, dashboard `/frontend_admin/admin_dashboard/dashboard_overview`. Disabled until permission and readiness verified; no links to legacy or sibling APIs.

## 4. API Contract & UI Data Requirements
| Function | Method / endpoint | Input / output |
|---|---|---|
| getAdminAccommodationProperties | CONTRACT_MISSING / null | Request + optional AbortSignal → rejected Promise<Snapshot> |
| mutateAdminAccommodationProperties | CONTRACT_MISSING / null | Scope + discriminated mutation + signal → Promise<never> rejection |
| estimateAdminAccommodationPropertiesProvisioning | none, pure | generateRooms, floorsCount, single/double/triple counts → rooms,beds,mode or null |
| adminAccommodationPropertiesMockQueryOptions | GET `https://accommodation-properties.test.invalid/read-model` TEST ONLY | fixtureRequest JSON query parameter, credentials omit, abort signal → validated Snapshot |
| parseAdminAccommodationPropertiesEnvelope | none, pure parser | unknown, expected request → strict envelope or throw |

Test success envelope `{success:true, requestId, message, data:Record[], meta:{total,request,quota}}`; failure `{success:false,requestId,message,data:null,errorCode,statusCode}`. No production method, pagination, ID generation, upload tokens, or authoritative schema inferred. Top-level meta validated against total/data; exact scope and property ID; detail at most one record and no quota; duplicate property IDs/foreign owner rejected. Fixture-only identity.

| UI field group | Snapshot path / source ID | Availability / behavior |
|---|---|---|
| Card name/slug/type/address/city/pincode/landmark/description | records[]. fields 107/146 | required, text; no fabricated stock cover |
| Code/state/status | information.code/state, status 206 | nullable → dash |
| Floors/amenities/rules/mess/deposit/rent day/bed plan/photos | record fields 107/135/139–144 | required; planned beds separate from actual; photos count only |
| Card and detail KPIs | metrics.rooms/buildings/totalBeds/occupiedBeds/vacantBeds/occupancyPercent/monthlyCollection/collectionMonth/hygieneRating 146/206 | nullable; aggregate unknown if any unknown, zero != unknown; rating not hardcoded; historical 2024-08 collections |
| Manager/contact | metrics.assignedManagerName, managers[], contactName/Phone, information.supportContact 135/146/206 | permission_masked; dash if null, otherwise withheld; server projection still required |
| Quota | meta.quota planId/planName/subscriptionStatus/usedProperties/maxProperties/usedBeds/maxBeds/asOf/canCreate 105/110/114 | nullable historical fixture; canCreate null; not authority |
| Info | information website/maps/officialEmail/facebook/instagram/logoUrl/gateOpen/gateClose/checkIn/checkOut/houseRules/agreement 205 | nullable; links/contact/agreement name masked, no navigation/upload; house rules null vs [] |
| Pricing | pricingRules[].id/propertyId/name/startMonth/endMonth/adjustmentType/adjustmentValue 095/135 | nullable vs empty vs populated; no price application |
| Form drafts | CreateDraft, InformationDraft, PricingDraft (types/schemas) 105/139–145/205/206/095 | local validated; no server-generated or owner fields in create draft |

## 5. Query Key Registry & Server State
`ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS.all(scope,environment)` = `['admin_accommodation_properties',environment,tenantId,branchId,userId,ownerId]`; list/detail/quota suffix; detail appends propertyId. `.request` chooses list/detail. `.blocked` = feature/production/blocked. Production hook uses skipToken, enabled:false, retry:false; returns constant blocked/data undefined even poisoned cache. Test query adds scenario and dedicated QueryClient retry:false/staleTime:0/gcTime:0/refetchOnWindowFocus:false/refetchOnReconnect:false. No pagination or reporting-period server filter; future backend must supply appropriate identity and query dimensions. Query keys do not authorize.

## 6. Mutation Inventory & Lifecycle Operations
| Mutation kind | Payload | Method/endpoint | Current effect |
|---|---|---|---|
| create | CreateDraft | CONTRACT_MISSING | Reject |
| editInformation | propertyId + InformationDraft | CONTRACT_MISSING | Reject |
| suspend / archive / delete | propertyId | CONTRACT_MISSING | Reject each |
| createPricingRule | propertyId + PricingDraft | CONTRACT_MISSING | Reject |
| deletePricingRule | propertyId + ruleId | CONTRACT_MISSING | Reject |
| uploadLogo / uploadPhotos / replaceAgreement | propertyId only (no verified upload DTO) | CONTRACT_MISSING | Reject each |

All ten must eventually use server authorization, CSRF, UUIDv4 Idempotency-Key, transactional reconciliation and deterministic toast IDs; no requests, headers, optimistic cache or invalidations executed now. Future successful property lifecycle invalidates scoped lists/detail/quota; pricing invalidates detail; provisioning invalidates via authorized host events, not imports. Delete retention/cascade and suspend/archive semantics unknown. Redacted information draft cannot be used as replacement payload.

## 7. Permissions and Role Rules
`owner` business role preserved under Admin namespace; verified user != owner profile. Server must enforce scope, property ownership, read field projections, pricing edits, quota, media and destructive actions; no platform-wide owner lookup. FRONTEND controls are UX only: BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND. Role layout + pages deny; production hook returns no records. Future permission names and session/CSRF/forced password policy require host evidence. All destructive controls disabled; real double confirmation and CODEOWNERS review pending.

## 8. State Ownership & Architecture Flow
Production page → notFound; independent wrappers → disabled hook → blocked presentation. Test-only loopback mount → exclusive worker → test QueryClient → exact-scope handler → schema/parser → directory/detail/info/pricing components. Local React state for wizard step, raw photo text, selected amenities, validation, discard and pricing/info drafts. Harness changes view/scenario/language reset local drafts with visible notice; resource/version key remount. No local/session business storage, no shared feature store. Theme preference only in isolated next-themes key. URL query `view=information` planned, not wired. Refresh/remount runtime unverified.

## 9. Offline, Loading, Empty, and Error States
EmptyState renders seven states: blocked, loading (min-h-64/four h-24 skeletons), empty, error, timeout, unauthorized, forbidden. Retry only error/timeout when callback supplied. Framework error ignores raw error and invokes reset. No fake empty data on failed reads; nullable info shown dash; known empty arrays separate. Empty directory includes disabled creation CTA and local draft when successful empty snapshot. Offline support not declared; no offline persistence. CLS, contrast, actual 401/403 behavior remain unverified.

## 10. Security and PII Rules (Data Masking & Guards)
Full masking of contact/manager identity, links and agreement names; fixtures use fake IDs and null private contact fields. Free-text address/description/house rules may contain PII; backend field projection and sanitization remain required. No client secrets, localStorage seed or raw error logs. Zod strict unknown fields, safe integer count, time HH:mm, rent day 1–28, months 1–12, HTTP(S) URLs without credentials, finite signed adjustment. These are provisional UI bounds, not authoritative input policy. Test origin `.invalid`, credentials omit, reject redirect, exact request scope, reject other method. No mock success mutation.

## 11. Accessibility Requirements (A11y)
Labels and aria-invalid/describedby on inputs, aria-current wizard step, progressbar numeric ARIA, loading status and reduced-motion pulse; native buttons disabled, status/error feedback. No active modal focus trap, restoration or verified route-leave protection; confirm groups local only. Test keyboard, long Hindi, contrast WCAG 2.2 AA, 200% zoom and seven widths in real browser. No compliance claim from source alone.

## 12. Background Tasks & Realtime Events
None implemented. Legacy create writes property then rooms/beds then audit; malformed audit expression can fail after partial writes. Backend atomic provisioning, audit and eventual job/rollback semantics must be specified. No polling/socket or fabricated audit events. Test delay 15 seconds only.

## 13. Feature Flags & Tenant Settings
No verified feature flag provider or entitlement API. Null quota/canCreate, historical subscription status and unverified tenant timezone/currency policy; INR/EN-IN/HI-IN formatting follows legacy UI only. Hindi JSON exists; B12 bilingual helper remains. Do not treat local language or quota as tenant policy. Mess-enabled draft is not activation of meal/wallet workflows.

## 14. Cache Invalidation & Consistency
No production reads/mutations or optimistic changes; test query isolated by environment, tenant, branch, user, owner, resource, scenario. Serialized handler installation prevents request scope races. Abort rejects queued/cancelled work; close waits before reset. Logout, session expiry, tenant switch, cache eviction, authoritative reconciliation, stale concurrent quota and multi-tab behavior need actual host integration. No raw cache copying between environments.

## 15. Migration, Rollback & Edge Cases (AI Warnings)
Preserve 223 legacy Owner files and 87 routes until B132/B133 dependency and alias evidence, then gated retirement. No replacement of original URLs yet. Legacy `OwnerCreate` conflates user and owner identity, falls back to first plan, writes non-atomically, has malformed audit expression. Explicit sharing counts estimate rooms=s+d+t, beds=s+2d+3t; if none and generateRooms then 4 rooms/floor, 2 beds/room; these are previews, not quota enforcement. Do not use planned beds for actual capacity. Unknown vs zero vs empty distinct. Cross-year seasonal range, overlap and negative final rent unspecified. Null masked fields are not deletion instructions. Revert the isolated B14 commit via reviewed normal revert if needed; no force-push, do not remove previous packets. Original pinned source must remain accessible.

## 16. Test Coverage Map & Quality Gates
`tests/admin_accommodation_properties.integration.test.tsx`: actual-library assertions for list/card/quota, concurrent list/detail, mismatch/405, all six scenarios with real 15s delay, locale/switch, masked info, wizard estimate/reset, pricing null/empty/populated via explicitly synthetic projection, poisoned production cache and ten mutation rejects, schema/range and locale keys. `playwright_E2E/.../admin_accommodation_properties.e2e.spec.ts`: browser fixture flows, local validation/discard, disabled actions, all six scenarios and 7 viewport widths with Hindi/dark. Tests authored, not executed in this environment. Stress datasets 10/100/500+, 200% zoom, actual auth/CRUD/idempotency, focus and contrast unverified. Test-only synthetic populated pricing and contact values in integration file do not extend the unchanged B11 fixture coverage. No real credentials.

## 17. Architecture Exceptions (ADRs)
| Decision | Scope / rationale |
|---|---|
| B05-EX-001 | User-approved staged sequence data→UI→docs/tests→domain→host/cutover; expires on verified B133; no waiver of gates |
| GitHub commit mode | User-authorized target gpt_superadmin_review, normal fast-forward; automatic previews not blocker; no merge or manual deployment |
| Disabled routes | Required while contracts absent; no live navigation claim |
| Local controlled state | Existing B12/B13 immutable; RHF/Zustand migration remains review obligation |
| 50-record rendering cap | Existing disclosure; not full pagination/virtualization compliance |
| Standalone harness | Test controls only; dedicated worker/server and query client; no production registration |

## 18. Known Contract Gaps & Bug Log
Evidence-backed findings, not RBG closures: (1) unscoped list/get legacy 106, (2) identity mismatch 105/143, (3) plan fallback 105, (4) non-atomic provisioning 105, (5) malformed audit expression 105, (6) fake pricing create 095, (7) no-op pricing delete 095, (8) soft delete/cascade mismatch 135, (9) hardcoded directory KPIs and fake wizard 206, (10) hardcoded hygiene 146, (11) inert info save/media 205, (12) platform owner360 simulated data 110. Remaining B11–13 gaps: actual fixtures for populated pricing/info not complete, permissioned patch semantics, media contract, exact translations, actual schema and browser behavior, stress browsing, B12 stale pricing note, focus/unsaved changes, server audit/financial reconciliation. Host: 14 placeholder handlers, 11 known external importers/16 edges/7 targets, complete Superadmin+host scan open; owner identity, auth/CSRF/cache/forced password, demo seed removal, next-intl, real build/test/runtime/deployment, Dashboard qualification and domain acceptance open. Effective GitHub write evidenced by prior eight commits; external deployment policy not verified; previews permitted by user, not production approval.

## 19. Rule Compliance Checklist (35+ Verification Items)
| Rule / check | Status |
|---|---|
| 0A.2 depth | static pass |
| 1 micro files <=300 lines | static source count; docs exempt |
| 2 role isolation | static pass |
| 3 descriptive names | static pass |
| 4 semantic theme | class inventory only, runtime open |
| 5 state pattern | partial (no Zustand) |
| 6 logic/UI separation | partial |
| 7 type isolation | partial inline UI props |
| 8 server/client boundary | static denial |
| 9 loading/error | authored; runtime open |
| 11 route config | static inactive |
| 13 feature map | authored 22 sections |
| 14 backend messages | blocked; contract missing |
| 15A tests | authored |
| 15B RHF+Zod | partial Zod; RHF absent |
| 15C state ownership | design only |
| 15D env | local-only E2E URL; host open |
| 15E monitoring | open |
| 19 clickable table | N/A cards, routes disabled |
| 26 async buttons | no enabled mutations; open |
| 30 table controls | paging/search open |
| 32 no barrels | static pass |
| 40 forbidden contract | authored |
| 43 masking | static/synthetic only |
| 44 no console.log | static pass |
| 48 empty state | authored, icon/CTA audit open |
| 55 stable keys | partial house-rule index+text |
| 64 responsive | tests authored, open |
| 68 table columns | N/A cards |
| 71 confirm | local discard only, destructive disabled |
| 72 verbs | named read/mutate, contracts missing |
| 73 import type | static review |
| 74 SCA/secrets | full scan open |
| 75 module MSW | authored |
| fixtures and global bootstrap isolation | source verified |
| 75D all fields | partial null-heavy fixtures |
| scenario registry | six authored |
| standalone harness | authored not runtime verified |
| dependency firewall | static pass |
| 5 gates | conditional |
| ZIP portability | not verified |
| 76 CODEOWNERS | open |
| 78 nullable dash | source partial |
| 79 unsaved guard | local confirmation only |
| 80 currency | Intl for cards/detail, raw estimate counts |
| 81 button stability | browser open |
| 82 deterministic toast | no active mutation; open |
| 83 idempotency | blocked, not certified |
| search debounce | N/A no search |
| horizontal scroll / zoom | tests authored / open |
| performance budgets | open |

## 20. Standalone Run, Mock & Test Harness
Use disposable checkout at B14 or later reviewed commit. Node version compatible with actual lockfile (CI uses Node 20), install via `npm ci`; `npm run test -- src/app/frontend_admin/admin_accommodation/accommodation_properties/tests/admin_accommodation_properties.integration.test.tsx` (pinned vitest jsdom alias `@`, vitest.setup.ts). Tests use MSW setupServer, no real auth. Fixture scope tenant `fixture-properties-tenant`, branch null, user `fixture-properties-user`, owner `fixture-properties-owner`; IDs `fixture-property-a/b`. Not credentials. Six keys ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT (15s then 504), UNAUTHORIZED_401, FORBIDDEN_403. Exclusive transport serializes requests.

For browser tests use a **disposable host**, outside the production route tree: copy leaf under the same `src/app/...` path (alias `@` → src), host CSS from pinned globals.css and Tailwind processing; generate worker using `npx msw init public --save` in disposable host only. Create a client-only preview page that mounts via `mountAdminAccommodationPropertiesHarness(container)` and awaits returned async disposer on unmount (guard late mount cleanup). Use a single mount, no StrictMode duplicate bootstrap or other worker. Start local dev server bound to loopback, set `PROPERTIES_HARNESS_URL=http://localhost:3000/properties-harness` to actual preview URL. Pinned Playwright config discovers `./e2e`, not mirrored path: create disposable config at checkout root with `testDir: './playwright_E2E/frontend_admin_e2e/admin_accommodation/accommodation_properties'`, chromium, `use:{serviceWorkers:'allow'}`, and run `npx playwright install chromium` then `npx playwright test --config=playwright.properties.local.config.ts`. Do not commit scaffold or config. Browser mounting requires actual worker asset and packages; these commands have not been executed successfully here. Loopback only, no deployed URL. No global host provider or demo session.

## 21. Module Portability & Host Integration Guide
1. Copy entire leaf and mirrored E2E to disposable checkout preserving aliases. 2. Run isolated harness/tests as §20; do not register production route until G1–G5 pass. 3. Verify host semantic CSS, next-intl, trusted auth/session, tenant/owner identity, query lifecycle, permissions and error/confirm/toast contracts; `host-stubs.d.ts` is intentionally empty, not proof of host compatibility. 4. Verify mock parity and actual Zod/MSW/React/Playwright, then establish production endpoints with authoritative backend tests before enabling routes. No sibling business imports or shared mock data. Strict portability is not established.

## 22. Deliverables & Version History (8/8 Portability Score)
| Criterion | Verified status |
|---|---|
| 1 ZIP self-sufficiency | open: actual dependencies/scaffold not executed |
| 2 Zero cross-module business imports | pass static |
| 3 Mock parity/scenarios | six authored; parity and actual runtime open |
| 4 Harness/bootstrap | authored, runtime open |
| 5 Token integrity | static classes inventoried; full design/contrast open |
| 6 Triad UI states | authored, real tests open |
| 7 Mutation safety | rejection only, idempotency/backend open |
| 8 Responsive breakpoints | tests authored, real browser open |

Strict score 1/8; G1 structure only, G2 design/synthetic only, G3 16 qualifying files (2 API + 1 hook + 1 types + 1 schema + 11 components) PASS, G4 authored not verified, G5 CONTRACT_MISSING. 34 physical leaf files after B14 plus one mirrored E2E. NOT fully qualified, no RBG closure. B11 data; B12/13 UI; B14 docs/tests. 2026-12-08 staging revision; baseline verified b4c4390dc2c37b5d22d16109da8918da8ad71766; resulting commit identified by external execution ledger (avoid self-referential hash).

### Pinned source traceability (Batch 03 IDs; original commit b61bde32e98d35f697493f5d89c7dce4a9008ce1)
All paths relative to `src/app/frontend_owner/`; original blobs reopened for this packet.
| ID | Path | Git blob SHA-1 |
|---|---|---|
|001|OwnerI18n.tsx|3f3ed0316e6c8b907c3eadaf5bcc4d73c8916088|
|095|owner_lib/owner_api/OwnerPricing.ts|6f889e633cff4376e0376ec0c8bb3e848c51e75d|
|096|owner_lib/owner_api/OwnerProperties.ts|fbc1a915779ba11c195adebff1a6f127f788f54a|
|105|owner_lib/owner_api/owner_properties/OwnerCreate.ts|46f9d4152fa129a593d8195af904426d981b37e9|
|106|owner_lib/owner_api/owner_properties/OwnerRead.ts|0562453b67685b672c767006a5f1ef2cb1e1ac20|
|107|owner_lib/owner_api/owner_properties/OwnerTypes.ts|269f54d61969a1af8069d04fc9bbf7f3883712eb|
|110|owner_lib/owner_api/owners/OwnerRead.ts|60bcc6ba1c9b2f1defc2ad48f7d1891b738364cd|
|114|owner_lib/owner_mock_seed.ts|410153ce3a031db907823ed98fbf4ce505970986|
|135|owner_properties/[id]/OwnerPropertiesDetails_components/OwnerPropertiesDetailsMain.tsx|6149f0d646cd38d0c15061d059d632b1a27943e9|
|136|owner_properties/[id]/page.tsx|e899d223f284e57c30ae374489c2fb33dff29e96|
|137|owner_properties/error.tsx|d909ccda4b4512c9d09f366160542853baeddfc0|
|138|owner_properties/loading.tsx|fcf7dc02ec5e00cd0205cdbf1e052cc91357226f|
|139|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreateAmenities.tsx|1e8cc7e7364bda3fb68c37dc865c0619bed9bdec|
|140|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreateBasicInfo.tsx|885453700c1b9bae144b3c7a014d6923727eec0f|
|141|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreateConfig.tsx|26692a0b0d8d46f17d15e23f7fcc1ab1c71c84fa|
|142|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreateLocation.tsx|28506d300ec341e674647fd50293cfd8f987bbcb|
|143|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreateMain.tsx|f72cd67188fb16458b77020f8172fd11aa3b793d|
|144|owner_properties/owner_create/OwnerPropertiesCreate_components/OwnerPropertiesCreatePhotos.tsx|c1b6f53bc3069b81289b6bcd27dfd813ac70dca5|
|145|owner_properties/owner_create/page.tsx|92b2892029b94017e560c622affad9fdec060222|
|146|owner_properties/owner_properties_components/OwnerPropertiesMain.tsx|4b9f784596948057756193d08a89ecce6887e0aa|
|147|owner_properties/page.tsx|b715562770bbd8f269578cfc9181bb388104222b|
|148|owner_properties/url_config.ts|c0582df3a33ab6e60956451f00b21461b9a77b9c|
|202|owner_url_config.ts|e69bacee7d84c580acb86d401a7a22257353dfd0|
|205|pg_management/info/page.tsx|8b344722762e613de4250c48f3ab527fa9b9641b|
|206|pg_management/properties/page.tsx|9b06cf10ae4543b1a22d18b96cfb7676de6af7b7|
