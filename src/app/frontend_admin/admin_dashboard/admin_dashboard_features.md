---
feature: admin_dashboard
owner_role: owner
ui_namespace: frontend_admin
tier: 3
module_version: 1
api_contract_source: normative-rules
last_verified_date: 2026-12-08
last_verified_commit: b61bde32e98d35f697493f5d89c7dce4a9008ce1
documentation_status: staging_current
acceptance: DOMAIN_ACCEPTANCE_CONDITIONAL
portability_score: not_certified
---
# Admin Dashboard — Domain feature map

## 1. Purpose, ownership and non-scope
The Dashboard domain is the Owner persona's high-level entry to read-only PG portfolio and property-level operational/financial summaries. The `frontend_admin` name is a UI namespace; it does not rename the backend `owner` role or grant permissions. Its sole candidate leaf `dashboard_overview` owns both original Dashboard views, not the parent. The domain root is only a routing/navigation shell: it cannot collect rent, change admissions, allocate beds, create properties, alter staff records, derive metrics or store business state. Production endpoints, permissions and backend tables remain CONTRACT_MISSING; the domain itself has no API, database, background jobs or business-state dependency.

## 2. Exact inventory and responsibility boundary
| Path (relative to admin_dashboard) | Responsibility | Status |
|---|---|---|
| `layout.tsx` | Server routing boundary, refuses to mount protected children while locked | Authored; no tabs emitted |
| `page.tsx` | Server default entry; denies because no eligible child exists | Authored; no redirects |
| `admin_dashboard_features.md` | Master domain map and navigation contract | Authored |
| `admin_dashboard_forbidden.md` | Domain-specific firewall | Authored |
| `admin_dashboard_theme_contract.md` | Domain token/UX contract | Authored |
| `dashboard_overview/` | Sole Tier-4 candidate; owns every Dashboard business feature and leaf docs | 25 physical files from B07–09, not qualified |

The mirrored `playwright_E2E/frontend_admin_e2e/admin_dashboard/dashboard_overview/admin_dashboard_overview.e2e.spec.ts` belongs to the leaf test scope, not the domain root. No second leaf is justified for a chart, card, filter, action, or the executive view. B10 adds zero executable business source files; G3 remains nine at the child, not fourteen. The domain has exactly five direct files and one child capability in the cumulative staged tree.

## 3. Canonical navigation contract
| Item | Exact identity | Status |
|---|---|---|
| Role navigation domain key | `admin_dashboard` | Candidate; unavailable |
| Primary label (B06 dictionary) | `Dashboard` / `डैशबोर्ड` | Metadata only |
| Domain root | `/frontend_admin/admin_dashboard` | Denied |
| Secondary leaf key | `dashboard_overview` | Candidate; unavailable |
| Secondary label (B06 dictionary) | `Overview` / `अवलोकन` | Metadata only |
| Canonical child URL | `/frontend_admin/admin_dashboard/dashboard_overview` | Denied, not registered as ready |
| Eligible child set | empty | Locked |
| Default destination | none (`null` in role readiness registry) | Deny via `notFound()`, no redirect |

These values match B06 `admin_navigation/config/admin_navigation.config.ts` and B07 `dashboard_overview/config/admin_dashboard_overview.url_config.ts`. They are documented metadata only, not imports or runtime authorization. B06 `READY_ROUTES` stays empty. The current domain layout and entry unconditionally call Next `notFound()` and never read/render children. No query string, locale preference, browser cookie, request header, preview flag or environment setting can unlock this code. An actual HTTP 404 and nested streaming behavior require host testing; the source boundary invokes the Next not-found primitive but no response status is asserted from synthetic tests.

Future activation requires explicit approved changes after verified server authentication, owner-profile/tenant/property authorization, eligible leaf qualification and route readiness. Then a thin domain layout may expose the single translated Overview tab with active-path indication and mount authorized children; the default entry may redirect only to that exact eligible child. A missing or unauthorized child must remain unavailable; never fall back to an unrelated module or old Owner path. Keep the role registry and domain entry consistent at cutover. The two internal Dashboard views stay inside the leaf; no duplicate domain tabs, new route groups or extra submodules. Current B10 scope cannot add a separate locale or navigation config file; use the established role labels via a verified zero-business presentation contract in a later authorized integration, not a direct import here.

## 4. Legacy route and source traceability
All source IDs below are from Batch 03 and Batch 04, pinned to the commit in frontmatter. Historical URLs are evidence, not redirects.
| ID | Source relative to `src/app/frontend_owner/` | Pinned blob | Obligation |
|---|---|---|---|
| 001 | `OwnerI18n.tsx` | `3f3ed0316e6c8b907c3eadaf5bcc4d73c8916088` | EN/HI labels; no browser session inference |
| 022 | `dashboard/page.tsx` | `6ae0e4b5df5e395f052a5f9ca848900f56c7e927` | Overview/pipeline/alerts |
| 059 | `owner_dashboard/error.tsx` | `d909ccda4b4512c9d09f366160542853baeddfc0` | Recovery boundary |
| 060 | `owner_dashboard/loading.tsx` | `fcf7dc02ec5e00cd0205cdbf1e052cc91357226f` | Loading |
| 061 | `owner_dashboard/owner_dashboard_components/OwnerDashboardMain.tsx` | `5f95c6dd007a18d77b1ed14744a80578b073f422` | Executive/operations and charts |
| 062 | `owner_dashboard/owner_dashboard_components/OwnerDashboardStatCards.tsx` | `910e54ce39a3d4adb62f905f80294844d98d86c0` | Four operational KPIs |
| 063 | `owner_dashboard/page.tsx` | `5ffe4271effcf198cbea59f1362fb5d44078f3ce` | Second original route |
| 064 | `owner_dashboard/url_config.ts` | `289d65d969e2f36782a30b8d9f19b5cd20e80750` | Historical `/owner/dashboard` |
| 088 | `owner_lib/owner_api/OwnerDashboard.ts` | `746075cd719733adf723a6b9c149883d0734b2e2` | Aggregate contract intent, legacy calculation caveats |
| 114 | `owner_lib/owner_mock_seed.ts` | `410153ce3a031db907823ed98fbf4ce505970986` | Test-only fixture provenance, never demo login |
| 202 | `owner_url_config.ts` | `e69bacee7d84c580acb86d401a7a22257353dfd0` | Historical role URLs; API prefix unverified |
| 056 | `owner_components/OwnerLayout.tsx` | `1d5e0ede6277f31031c3c2b45343d66739e5736c` | Legacy sidebar Dashboard link |
| 058 | `owner_components/OwnerRequireOwner.tsx` | `ce34c9a614961a2d239f06c9d6423cdb137db10a` | Guard seeds session; unsafe to reuse |

Both `/frontend_owner/dashboard` (022) and `/frontend_owner/owner_dashboard` (063) map to the same planned child URL above. Neither existing route is deleted, modified, redirected or registered as an alias by B10. `/owner/dashboard` is a legacy constant, not proof of a functioning route. Preserve 223 legacy files and all 87 route obligations until B132 reference sweep and B133 verified cutover; retirement is separately gated.

## 5. Feature preservation and logical integrations
| Capability / user journey | Owning leaf behavior | Current status |
|---|---|---|
| Portfolio overview and property selection | Overview view; property membership and reporting scope validation | Staged, no live data |
| Student counts, beds, occupancy, collections, expenses and dues | Typed metric cards and nullable fields | Staged |
| Admission pipeline, recent admission activity, new admission, collect rent | Overview read model; disabled cross-feature actions | Staged / contract missing |
| Complaint, overdue, vacancy, checkout alerts; audit view | Scoped alerts and disabled planned destinations | Staged / contract missing |
| Business health, six quick actions, executive financial summary | Executive view; derived health/profit, caveats and disabled destinations | Staged / reconciliation open |
| Expense breakdown, collections/pending trends, operational drilldown | Leaf chart/list presentation; no invented history | Staged, visual equivalence pending |
| Defaulters, vacant beds, enquiries, staff, mess, annual revenue | Masked lists and nullable unverified aggregates | Staged |
| Empty, loading, retry, timeout, 401, 403, partial and blocked states | Leaf boundaries and test scenarios | Authored; real runtime unverified |
| Locale and formatting | Leaf dictionaries and locale-aware display | Canonical host next-intl pending |

Logical integrations use planned URL destinations only, owned by the leaf config; no domain imports. Accommodation: property create and available beds; Students: admissions, directory/add student and notice period; Finance: rent, dues and accounting reports (legacy Tax & Compliance intent); Maintenance: complaints; Communication: notices; Reports: analytics and audit logs. These actions remain disabled. The domain never dispatches events or invokes a mutation in another capability. Follow `dashboard_overview/admin_dashboard_overview_features.md` for all field mappings, exact scenario definitions and test/portability instructions.

## 6. Server boundary, state and dependencies
The only runtime import in each domain file is `notFound` from `next/navigation`; layout additionally uses type-only `ReactNode` from React. No API, query cache, MSW, seed, property context, browser storage, server session adapter or business provider is introduced. The parent B06 layout also unconditionally denies; the B07 hook uses `skipToken`, `enabled: false` and masks cached data; B07 production endpoint is null and direct API throws. The leaf page exists, but this domain never renders it. Frontend denial does not prove server authorization and does not replace authorization at every data access. Do not equate a Next layout with protection of an API or guarantee that nested server work never executes. Host API security, identity mapping and cache lifecycle are separate gates. All business logic belongs in the leaf; all other domains remain independently removable at the source-import level for B10, not yet verified by the real host build.

## 7. Qualification and acceptance ledger
| Gate | Status after B10 |
|---|---|
| G1 Navigation | STRUCTURE_VERIFIED; child route physically authored, runtime navigation not enabled |
| G2 State/lifecycle | DESIGN_AND_SYNTHETIC_ONLY; actual independent refresh/reset unverified |
| G3 5–20 business source files | PASS, exactly 9 leaf business files; B10 adds none |
| G4 Isolated harness/testability | AUTHORED_NOT_VERIFIED; real React/MSW/Zod integration and browser not run |
| G5 Cohesive backend read-model contract | CONTRACT_MISSING |

Candidate only. Domain acceptance remains conditional even though the root quarantine and import boundary are statically verifiable. B09 strict verified portability remains 1/8, not upgraded. Six scenarios, 11 integration tests, 14 Playwright tests and 22-section leaf map authored; actual runtime counts 0/11 and 0/14. Seven viewport checks, zoom, contrast, visual equivalence, canonical localization, full stress datasets, telemetry/performance, source/host build and complete API contract remain open. B09 identified Playwright `testDir: './e2e'` mismatch with mirrored path, disposable browser worker/host setup unexecuted, and exact-scope MSW collision mitigated by serialized test transport (synthetic only). Prior summary limits, index-based keys, chart geometry and host integration review are retained; no edits outside B10 allowed.

## 8. Carry-forward security and dependency gates
B02 V2 re-read: 475 files literal-scanned across six external role/login trees; minimum 11 importing files, 16 direct edges, seven Owner services (Manager 8/13, Staff 3/3), full Superadmin and computed/relative/transitive sweep NOT_VERIFIED. All 14 local API handlers placeholders. Preserve `owner` backend role, `ownerId`, `propertyId`, `assignedPropertyIds`; user-vs-owner-profile mapping remains unresolved. Auth/session/CSRF, logout/forced password, tenant enforcement, permission masking, production API schemas/transport, idempotency, transactional guarantees, accounting/admission/alert semantics and host demo seeding open. Do not use fake cookies, browser cache, local seeds or synthetic fixture identities as trust evidence. Canonical next-intl and tenant cache reset remain open. Effective remote write permissions and external deployment isolation not proven; branch remains absent, no remote writes. B05-EX-001 authorizes staged sequencing only, not a security or quality waiver. No feature removal, release or RBG certification.

## 9. Verification and rollback
Batch 10 verification artifact is external to the five source paths: `BATCH_10_VERIFY_DRAFT.cjs`, run with `NODE_PATH=$(npm root -g) node BATCH_10_VERIFY_DRAFT.cjs /mnt/data`. Checks use filesystem/AST and synthetic injected Next `notFound`, not actual framework routing. Rerun B06–09 verifiers with their documented paths. Runtime host requirements: verified dependencies, actual `tsc --noEmit`, ESLint, Vitest/MSW/Zod, build, mirrored E2E discovery/config and independent domain/leaf access tests including unauthorized direct child access, denial after logout and property/tenant switching. Test-only disposable host must not bypass real production route checks. Full host copy-paste/removal test, security scans and deployment isolation are open. Rollback CP010-pre -> delete only the five B10 additions in disposable staging, retain all 39 prior path hashes; CP010-post cumulative 44 staged files, no commit. No force-push or deployment. Next B011 is a separate authorized local packet, not automatic activation of this domain.
