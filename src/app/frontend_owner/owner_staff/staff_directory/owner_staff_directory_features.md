---
feature: "owner_staff_directory"
owner_role: "owner"
module_version: 1
api_contract_source: "normative-rules; no verified HTTP staff contract"
last_verified_date: "2026-12-09"
last_verified_commit: "dfa07eaf452a9574db4b2ede9ab014bba666ee28"
documentation_status: "S07L bounded re-audit; release blocked"
portability_score: "0/8 fully verified"
---

# Owner Staff Directory — Consolidated Feature Map (RBG-S07E)

Status: **REPAIR_REQUIRED / PARTIAL / NOT_VERIFIED**. This record describes the bounded candidate built on the recorded baseline, not an approved production release.

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)
The owner can inspect sample employees by role, browse the separate browser-store Team directory, view a staff profile and enter the existing onboarding form. Sample rows are local demonstrations, not authoritative staff accounts; never merge them with the service-backed Team list. The detail/create routes are sub-views of this entity lifecycle, not separate modules. Payroll, disbursements, real authentication/provisioning, backend access control and new permission definitions are out of scope for structural repair.

### Feature Ownership & System Context
- Owner Staff / directory; no verified staff HTTP service or authoritative SQL table. Legacy OwnerTeam service uses browser storage keys USERS, STAFF and AUDIT_LOGS; no background job is invoked.
- Canonical role/domain/leaf: `src/app/frontend_owner/owner_staff/staff_directory/`.
- 18 executable components after extracting the sample modal and table; 5–20 target satisfied. The four flows share the same domain and routes; full five-gate autonomy remains unverified.

### Dependency Manifest
React local state, Next navigation, Lucide icons, native inputs and legacy service/context; TanStack Query, Zustand, RHF/Zod, MSW and verified HTTP API are not implemented. No sibling business feature imports found in the 16 baseline components plus new sample components; role-level business dependencies still violate standalone portability.

| Folder / artifact | Actual responsibility |
|---|---|
| page.tsx, [id]/page.tsx, create/page.tsx | Thin server route entries |
| loading.tsx, error.tsx | Restored legacy fallback UI at canonical leaf; no not-found route stub |
| components/ | 18 leaf-owned UI/orchestration files |
| config/ | Typed URL and empty HTTP API contract |
| contracts/ | Host import inventory, not ambient standalone declarations |
| tests/ | Two route contract specs, test-only imports of legacy entries |
| documentation trio | Feature map, restrictions and observed token inventory |

### Approved External Dependencies & Expected Host Contract
**S07J current boundary:** `api/owner_staff_directory.host.ts` is the sole runtime Team-service bridge; it delegates activeOwnerId, listByOwner, getTeamMemberById, createTeamMember unchanged to the existing scoped browser-store service. Local structural DTO and presentation types in `types/owner_staff_directory.types.ts` are not a server contract. `contracts/host-stubs.d.ts` declares explicit expected local host shapes without importing parent implementation types. PropertyContext, Pagination, useTableSync, Next.js, React and Lucide remain host requirements; TeamFilters retains a type-only OwnerTeam import. The shared service continues to own session and storage checks and remains a legacy dependency, not a verified portable backend. Existing security and legacy-route tests intentionally import their actual host subjects. Do not replace production calls with fixtures or use ambient module declarations that shadow real host modules. Historical dependency notes below describe earlier checkpoints.
Legacy exceptions (not approval as canonical core): `owner_lib/owner_api/OwnerTeam` exposes `listByOwner(ownerId): TeamMember[]`, `getTeamMemberById(userId): TeamMember|null`, `createTeamMember(dto, actorId): TeamMember` synchronously; exported StaffRoleType, StaffPermissions, StaffProfile, CreateStaffDto, TeamMember. `owner_lib/owner_auth/OwnerSession.getSession(): SessionUser|null` supplies id and role from localStorage. `owner_components/OwnerPropertyContext.useOwnerPropertyContext()` supplies properties (id/name/address), selectedPropertyId and setter. `@/components/ui/Pagination` takes currentPage, totalPages, onPageChange; `@/lib/hooks/useTableSync` returns page/setPage/search/setSearch/debouncedSearch. Host OwnerRequireOwner wraps all owner routes with a client guard. Next router, React and Lucide are package dependencies. S07F adds getActiveTeamOwnerId(): string|null to the existing OwnerTeam host contract and a leaf-local useOwnerStaffDirectoryActiveOwner hook. No server session/tenant contract can be inferred from these mocks.

## 2. Screen Inventory & Component Responsibility Map
| Screen | Route suffix (base: /frontend_owner/owner_staff/staff_directory) | Behavior / data source | Status |
|---|---|---|---|
| All Staff | / | Sample name/ID search, local add modal | Demo |
| Managers | ?view=managers | Exact Property Manager filter | Demo |
| Cooks | ?view=cooks | Role substring Cook, including Head Cook | Demo |
| Team | ?view=team | listByOwner; search, role/property filter, nine-card pages | Legacy browser store |
| Profile | /[id] | getTeamMemberById; read-only profile, employment, branches, permissions | Demo-owner scoped; server P0 |
| Create | /create | Single form -> createTeamMember -> credential success | Hardened demo provisioning; server P0 |

### Component Responsibility Map
All files begin OwnerStaffDirectory and end .tsx.
| Suffix | Responsibility |
|---|---|
| Main | Sample rows, filters, modal state/save, toolbar |
| SampleModal | Sample name/role inputs and close/save controls |
| SampleTable | Sample employee rows, status, actions, empty message |
| TeamMain | Session read, list, filters, URL sync, pagination and loading |
| TeamFilters | Name/phone, role and property controls |
| TeamCard | Staff summary, role appearance and existing profile link |
| DetailsMain | User ID lookup, assigned properties, not-found/loading/back |
| DetailsProfile | Initials, role, phone and email |
| DetailsEmployment | Salary, shift, date joined |
| DetailsBranches | Assigned property list or empty state |
| DetailsPermissions | Read-only five permission indicators |
| CreateMain | Form state, toggles, validation, submission and success |
| CreatePersonalDetails | Name, phone, manager/cook role choice |
| CreatePropertyAssignment | Property checkboxes and no-properties state |
| CreateCredentials | Email and temporary password |
| CreateEmploymentTerms | Salary, joining date and shift |
| CreateManagerPermissions | Five checkboxes shown for manager |
| CreateSuccess | Credential handoff, copy, back |

## 3. Navigation Contract & User Flows
- Domain root redirects to all; three existing sample sidebar/tab links select view. Keyed sample page remounts when changing role views; Team has independent keyed state.
- Legacy `/frontend_owner/staff/{all,managers,cooks}` redirects in next.config.ts. Legacy `/frontend_owner/owner_team` forces view=team and keeps other query values. Legacy `/frontend_owner/owner_team/[id]` and `/frontend_owner/owner_team/owner_create` redirect to canonical details/create with query values preserved. ID builder encodes reserved characters; create is a reserved static segment (service creates usr_ IDs).
- Existing Team card and create controls still target unresolved `/owner/team/:id` and `/owner/team/create`. Centralized exact destinations without alias activation or new sidebar exposure. Canonical detail/create routes already existed from S07C/D. Back/cancel links return to Team. Login handoffs /manager/login and /staff/login are retained strings, not verified routes.
- Flow A: choose view -> search -> open sample modal -> save adds fixed local row; visible input text is not submitted. Flow B: Team loads session owner's profiles -> search/filter/page -> legacy card links remain unresolved. Flow C: visit existing detail route -> lookup and render or not found -> back. Flow D: existing create route -> complete five sections -> select at least one property -> local service call -> show success or inline error. No multi-step navigation state.
- Logical boundaries: payroll/accounting are sibling domains, no code imports; staff/manager login is URL handoff only.

## 4. API Contract & UI Data Requirements
No verified HTTP method, endpoint, envelope or request ID. OWNER_STAFF_DIRECTORY_API is deliberately empty, not a promise of a future API. Actual synchronous contracts:
| Call | Input | Return |
|---|---|---|
| listByOwner | ownerId string | TeamMember[] |
| getTeamMemberById | userId string | TeamMember or null |
| createTeamMember | CreateStaffDto, actorId string | TeamMember or thrown Error |
| getSession | none | SessionUser or null |
| useOwnerPropertyContext | none | properties, selectedPropertyId, setter |

| UI | Fields | Source / missing behavior |
|---|---|---|
| Sample table | id/name/role/phone/property/salary/status | local fixed rows; no rows message |
| Team cards | user.id/name/phone/assignedPropertyIds, profile.staffType/shift/joinDate | listByOwner; assignment count fallback 0; empty state |
| Profile | user.name/phone/email, profile.staffType | detail lookup; phone N/A, absent record message |
| Employment | profile.salary/shift/joinDate | detail lookup; salary locale en-IN; malformed value handling unverified |
| Branches | user.assignedPropertyIds, properties[].id/name | filtered context; none message |
| Permissions | profile.permissions.canEditRent/canAddExpense/canOnboardStudent/canBroadcast/canCollectCash | five boolean indicators; not an authorization boundary |
| Create | name/email/phone/password/roleType/assignedPropertyIds/salary/joinDate/shift/permissions | native form state; required/minimum checks; assignment error |
| Success | entered email/password, role login URL | ephemeral state; plaintext exposure P0 |

## 5. Query Key Registry & Server State
No TanStack Query or tenant-scoped query key registry. Team reads list on session user ID effect; details reads user ID; local sample collection is independent. Browser store is not authoritative server state. Do not invent query keys without a verified API contract.

## 6. Mutation Inventory & Lifecycle Operations
Sample Save appends a fixed row with random EMP ID and role-dependent salary; no persistence. Create calls local service once per valid submit path, inserts user/profile/audit records and returns success or exception; no verified idempotency, transaction, backend authorization or server response envelope. No edit/delete or payroll operations implemented here.

## 7. Permissions and Role Rules
OwnerRequireOwner is the inherited client guard. Manager/cook role selection is exposed, but service type also supports guard/cleaner. Manager permission fields are UI data, not authorization. Owner-scoped list filters profile.ownerId; detail lookup now checks both user/profile owner against active demo owner; property and actor inputs are checked against local records; server enforcement remains absent. Do not activate unresolved links or treat client role checks as server enforcement.

## 8. State Ownership & Architecture Flow
Sample Main owns sample rows/search/modal and supplies rows/callbacks to extracted UI. Team Main owns list/filter/pagination and reads shared property context. Detail Main derives assigned properties and supplies panels. Create Main owns form/submission/success state and supplies section props; no state persistence added. Existing service reads/writes remain behind legacy host imports, not a verified API adapter. S07F adds one leaf-local active-owner hook and owner-keyed snapshots; no new shared store or parent business folder introduced.

## 9. Offline, Loading, Empty, and Error States
Team skeletons and empty cards; sample empty table; detail spinner/not-found; create inline error/submitting label and property-empty message. S07E copies existing legacy loading/error route fallbacks into canonical leaf (retry button invokes reset). Legacy boundaries remain for old redirect tree. No verified offline handling, timeout, not-found boundary, network error scenarios or CLS measurement.

## 10. Security and PII Rules (Data Masking & Guards)
P0: localStorage session and demo seeding are not server authorization. S07F scopes profile/list reads and creation to an active local owner, removes fallback password and masks the input/success display by default. Plaintext browser persistence, explicit private reveal and separate nontransactional writes remain. The S07F follow-up removes the credential clipboard affordance (Rule 47). No live credentials accessed or accounts created for testing. Do not add access paths; require verified server-scoped read/create contract, least privilege, validation, credential provisioning and secure storage before production. Permission form state may persist when switching role, but S07F strips manager permissions from newly created non-manager profiles at the service boundary; backend enforcement unknown. Phone/email masking, secret scan and audit reliability not verified.

## 11. Accessibility Requirements (A11y)
Native inputs/buttons and existing modal layout preserved. Sample modal lacks verified dialog semantics, focus trap and label association; row action controls lack accessible labels/working handlers; profile back links are icon-only. Error retry exists but screen-reader announcements, contrast, keyboard navigation and seven breakpoints not executed. Record as open.

## 12. Background Tasks & Realtime Events
No sockets, polling, jobs or subscriptions in inspected components. Browser-store writes are synchronous. Do not invent realtime contracts.

## 13. Feature Flags & Tenant Settings
No verified feature flag or tenant setting controls. Selected property is shared owner context, not security authorization. Do not introduce flags or infer tenant ID from URL.

## 14. Cache Invalidation & Consistency
No Query cache. Team reads on mount/session user change; back navigation remount may refresh list but browser behavior unverified. No verified cache purge at logout/tenant change or authoritative mutation reconciliation. Sample state does not update Team.

## 15. Migration, Rollback & Edge Cases (AI Warnings)
S07A/B/C/D compare counts: 17/11/16/18 physical paths, counting both ends of moves. S07E baseline is recorded in frontmatter; expected 18 physical changes (four additions, fourteen modifications). S07A sample logic and sample view semantics retained; S07E extracted modal/table reconstruct exactly after reversing import, callback and numeric colSpan normalization. Team link and login substitutions reverse exactly to the baseline source; fallback route sources copied byte-for-byte. No service or redirect changes in S07E. To roll back, revert only S07E commit; retain prior commits. Legacy Team and detail adapters are known remaining exceptions: default-branch code search previously returned zero for known references, so branch-wide closure is NOT_VERIFIED; retain adapters/redirects rather than deleting unverified consumers. Legacy aliases not newly activated. Random sample IDs may collide; role changes may preserve manager permissions; duplicate email local service throws.

## 16. Test Coverage Map & Quality Gates
Existing two route specs extended: 7 URL tests and 8 redirect tests (15 authored cases). Node 22.16.0/TypeScript 5.8.3 isolated harness ran 14 equivalent grouped checks on exact Git-hash-matched config and three legacy redirect sources, with mocked redirect: 14/14 PASS. Strict isolated config typecheck PASS. Not actual Vitest/Next/browser execution. Sample source reconstruction and three route consumer source reversals PASS; 16 baseline component sources inventoried. Full dependency build, integration, all branch-wide references, runtime, backend and authorization NOT_VERIFIED. No MSW or component harness, no stress fixtures, no Playwright coverage established.

## 17. Architecture Exceptions (ADRs)
| Decision | Rationale / status |
|---|---|
| Same leaf for list/detail/create | Same lifecycle; no nano-module; route-only nested segments |
| Local sample data and legacy host service retained | Preserve behavior without fabricated API; not production compliant |
| Keep legacy adapters and redirects | Reference closure unavailable; temporary, not architectural approval |
| Centralize unresolved paths without activation | Preserve existing link values and security boundary |
| Restore legacy fallback UI | Same source behavior, not a new generic business feature |
| Scope bounded to 18 paths | Remaining security, full typing, hooks, token repair, harness and legacy cleanup separate verified checkpoints |

## 18. Known Contract Gaps & Bug Log
| Severity | Finding / evidence | Status |
|---|---|---|
| P0 | OwnerRequireOwner uses demo session; S07F scoped lookup is client-only | Server enforcement open |
| P0 | Plaintext storage/explicit handoff and nontransactional writes; fallback removed, display masked | Open server-side |
| P1 | TeamMain/Card link destinations lack confirmed route/redirect; role login handoff unverified | Centralized, not activated |
| P1 | Host contracts inventory is not ambient; integration tests import legacy pages | Open |
| P1 | Legacy adapters, old fallback routes and generic URL config remain | Closure unverified |
| P1 | ts-nocheck/any, missing RHF/Zod/Query/MSW, raw theme styles | Open |
| P1 | Sample fields ignored, View/Edit no handlers, random IDs and index keys | Preserved existing behavior |
| P1 | Role switch permission state; native-only validation, no transactional/idempotent create | Open |
| P2 | Navigation active state, accessibility, layout parity, fallback reduced-motion and responsive checks | Open |

## 19. Rule Compliance Checklist (35+ Verification Items)
Source-level ticks are limited to specifically verified facts; no checked item implies release.
- [x] Rule 0A.2: single canonical leaf at depth 1.
- [x] Rule 1: 18 React business components, each below 300 lines; sample sections extracted.
- [x] Rule 2: no cross-role imports in inspected business components.
- [x] Rule 3: canonical component names and primary exports; route/contract exceptions.
- [ ] Rule 4: theme independence — raw colors and opacity remain.
- [ ] Rule 5: Query/Zustand state — absent.
- [ ] Rule 6: logic hooks — direct effects/mutation in Main.
- [ ] Rule 7: type isolation — inline types and ts-nocheck.
- [x] Rule 8: route entries server by source, Main client.
- [ ] Rule 9: fallback sources restored; non-generic and not-found/runtime not verified.
- [ ] Rule 11: URL config centralized; unresolved external/legacy links remain.
- [ ] Rule 13: 22 sections authored; missing verified API and harness.
- [ ] Rule 14: hardcoded messages.
- [ ] Rule 15A: route specs present; full hook/component coverage absent.
- [ ] Rule 15B: RHF/Zod missing.
- [ ] Rule 15C: state placement not fully compliant.
- [ ] Rule 15D: host env validation not verified.
- [ ] Rule 15E: monitoring absent/unverified.
- [ ] Rule 19: clickable rows not implemented.
- [ ] Rule 26: spinner/async loading patterns incomplete.
- [ ] Rule 30: sample lacks pagination/sort, Team no sort controls.
- [ ] Rule 32: legacy adapters remain.
- [x] Rule 40: specific forbidden document present.
- [ ] Rule 43: PII masking not implemented.
- [x] Rule 44: no console.log in inspected business components.
- [ ] Rule 48: dedicated empty-state components absent.
- [ ] Rule 55: sample index keys.
- [ ] Rule 64: seven viewport checks not run.
- [x] Rule 68: sample header/body five columns, empty row colSpan 5.
- [ ] Rule 71: destructive flow not implemented; no verification claim.
- [ ] Rule 72: HTTP API contract missing.
- [ ] Rule 73: full import type audit incomplete.
- [ ] Rule 74: security scan not run.
- [ ] Rule 75: module MSW absent.
- [ ] Module-owned fixtures: only local sample data, no MSW.
- [ ] Global MSW bootstrap isolation not verified.
- [ ] Rule 75D: no MSW UI parity fixtures.
- [ ] Mock scenario registry absent.
- [ ] Standalone harness absent.
- [ ] Self-containment: host business deps.
- [ ] Dependency firewall: legacy role-level business imports/test legacy imports.
- [x] Maximum nesting: one leaf, create/[id] route-only.
- [ ] Five-gate autonomy not fully verified.
- [ ] ZIP portability unverified.
- [ ] Rule 76: CODEOWNERS coverage not verified.
- [ ] Rule 78: nullable fallback incomplete.
- [ ] Rule 79: unsaved-changes guard absent.
- [ ] Rule 80: currency formatter not standardized.
- [ ] Rule 81: button width stabilization unverified.
- [ ] Rule 82: toast deduplication not implemented.
- [ ] Idempotency: no verified mutation protocol.
- [ ] Debounced search: sample immediate, host Team hook unverified.
- [ ] Horizontal overflow: browser tests not run.

## 20. Standalone Run, Mock & Test Harness
- Host test commands (from repository root with locked dependencies installed): `npm exec vitest -- run src/app/frontend_owner/owner_staff/staff_directory`; targeted preview: `npm exec vitest -- run src/app/frontend_owner/owner_staff/staff_directory/tests/OwnerStaffDirectoryHarness.test.tsx`; `npm exec tsc -- --noEmit`, `npm run lint`, `npm run build`.
- Host dev route: `npm run dev`, canonical /frontend_owner/owner_staff/staff_directory, existing detail/create routes in a synthetic-only environment. No real account creation or credentials in verification.
- Test-only component `tests/harness/OwnerStaffDirectoryHarness.tsx` renders actual SampleTable and detail Profile/Employment/Branches/Permissions with local synthetic fixture factories, no production bridge, route navigation, session, storage or network. Props select ACTIVE_RECORDS, EMPTY_DATA, UNAUTHORIZED, LOCAL_ERROR, LOADING. Unknown scenario fails closed. These are presentation scenarios, NOT HTTP status, latency, authorization, MSW or complete feature integration simulations. No harness route registered.
- Module-owned `mocks/fixtures/owner_staff_directory.fixtures.ts` owns previous sample rows and predefined additions, and separate read-only preview member. Factories allocate fresh objects; preview does not seed live storage. No verified HTTP endpoints exist; OWNER_STAFF_DIRECTORY_API stays empty. Do not invent MSW paths or pretend LOCAL_ERROR/LOADING/UNAUTHORIZED equal actual SERVER_500_ERROR/NETWORK_TIMEOUT/UNAUTHORIZED_401. Required HTTP scenario coverage is blocked.
- Five authored RTL/Vitest preview cases (active, empty, denied, local error/loading, fixture independence) not executed with actual dependencies. Node/TS mocked JSX scenario dispatch was executed, not DOM rendering. Checkout still fails DNS; installed Next.js guides (AGENTS.md), real React/Vitest and mirrored E2E unavailable. No standalone ZIP qualification.

## 21. Module Portability & Host Integration Guide
1. Transfer the complete leaf, documentation and required package/alias configuration. The test-only preview's presentation imports are leaf-local; no verified independently installable ZIP yet.
2. For real host integration register the existing canonical route and preserve actual legacy redirects. No new routes or preview exposure. Retain parent owner guard; no fake session or authorization fallback.
3. Implement the exact local contracts and theme tokens from section 1 and the theme contract. Production adapter currently calls actual OwnerTeam; remaining property context, Pagination, tableSync and TeamFilters type-only import require host compatibility. Verify scoped behavior against actual service, do not use preview fixtures as the adapter implementation. Existing explicit type-only host contract is not ambient standalone compilation guarantee.
4. Run targeted preview and integration tests in a real installed host; obtain genuine HTTP and auth contracts before MSW interception or backend migration. Execute full typecheck/build/lint/browser/E2E and all eight portability gates before freeze. Do not certify on mocked JSX or source-only checks.

## 22. Deliverables & Version History (8/8 Portability Score)
0/8 fully verified release gates (not a claim that no source checks passed).
- [ ] ZIP self-sufficiency
- [ ] Zero cross-module/role-level business dependencies
- [ ] Five-scenario mock parity
- [ ] Standalone harness
- [ ] Token integrity
- [ ] Verified loading/empty/error triad
- [ ] Mutation safety/idempotency
- [ ] Seven responsive viewports

| Checkpoint | Date | Physical paths | Evidence |
|---|---|---|---|
| S07A | 2026-12-09 | 17 | Sample directory consolidation |
| S07B | 2026-12-09 | 11 | Service-backed Team migration |
| S07C | 2026-12-09 | 16 | Detail migration + route specs |
| S07D | 2026-12-09 | 18 | Create workflow migration |
| S07E | 2026-12-09 | 18 candidate | Source audit, sample extraction, canonical boundary restoration, route contract consolidation, docs and tests |


### RBG-S07F — Browser-store security hardening (2026-12-09)
Baseline: `df8f207c28e19c4c650260630e3cb28e535bd367`. Status: **REPAIR_REQUIRED / PARTIAL / NOT_VERIFIED** for production. This checkpoint changes the existing demo implementation only; it does not establish a trusted authorization boundary.

| Finding | Bounded repair |
|---|---|
| User-ID-only lookup / mismatched profile ownership | Require current active owner session plus matching active stored owner account; both user and profile must belong to that owner. Missing/foreign/deleted/mismatched reads return null/empty. |
| Caller-selected owner/actor | Reject list for a different owner; reject create for mismatched actor; deny password-change-required owner. |
| Foreign, deleted, unknown or empty property assignment | Verify all IDs in existing property store before any insert, deduplicate IDs; filter UI property context by active owner. |
| Hidden manager controls retained after role change | Persist only five known boolean permissions; all false for cook/guard/cleaner. Existing non-manager records are not rewritten. |
| Temporary password fallback / exposed service results | Reject missing/blank/short passwords, remove fallback; strip password from list/detail/create returned user object; trim email for duplicate matching. |
| Stale owner/route UI state | Local active-owner hook checks browser store on render/storage/focus/visibility; list/detail render only matching owner/route snapshot; create resets form and success on observed owner change, clears form password after success. No guarantee of immediate same-tab revocation. |
| Visible credential field and misleading clipboard alert | Mask input and success password by default; deliberate reveal only. S07F follow-up removes credential clipboard action and adds accessible input visibility toggle (Rules 23 and 47). The entered credential still exists transiently for handoff and is persisted by legacy login implementation. |

Actual service method signatures remain unchanged; `getActiveTeamOwnerId()` is added to the legacy owner service and consumed by the leaf hook. Existing payroll caller uses listByOwner and demo creation with explicit password, owned properties and supported staff roles; signatures remain compatible, but non-manager permissions are now deliberately stripped. No unrelated payroll/auth files changed. All rejected tested create operations left synthetic store unchanged. No live data, credentials or accounts used.

Verification: exact 148-line OwnerTeam.ts candidate transpiled with TypeScript 5.8.3 and executed in Node 22.16.0 with synthetic in-memory storage/session/id adapters. **26/26 isolated cases passed**: active/anonymous/non-owner/missing/suspended/deleted/password-change-required/role-mismatch owner; forged actor; cross-owner lists/details/profile reads; inconsistent/deleted records; redaction; owner switch; empty/foreign/deleted/unknown properties; missing/blank/short passwords; unsupported roles; normalized duplicate emails; blank identity fields; successful manager create/first-login/audit and manager-first list sort; supported non-manager role creation/permission stripping; strict boolean whitelist and deduplication. Git blob `404946bb4e4e53707c3f6ea457953bbc2ac08c65` matches executed source. Added 11 Vitest cases (authored, not run in installed project). UI source reviewed, not browser-tested. Full Git checkout blocked by DNS; installed Next.js guides, ESLint, repository typecheck, Vitest, browser, branch-wide references and integration remain NOT_VERIFIED.

**Unresolved P0:** server login/verify routes are placeholders; no verified staff HTTP endpoint, cookie/token verification, server tenant enforcement, real password hashing/invitation or transactional/idempotent provisioning. OwnerRequireOwner and property provider still seed/accept demo client session; same-tab session changes are not universally observable. ManagerAuth/StaffAuth compare plaintext, so changing the stored password representation here would break existing login. Browser storage and explicit credential handoff remain sensitive and noncompliant; clipboard action is removed. Direct localStorage mutation can bypass these client checks. No new route alias or sidebar exposure. No production security claim. Do not connect real staff data until backend contract and credential lifecycle are implemented and verified.

### Consolidated RBG Closure Ledger
| Finding | Resolution |
|---|---|
| Missing canonical fallback route entries | Loading/error copied from legacy source |
| Sample modal/table mixed in Main | Extracted with source reconstruction |
| Raw Team card/create and login path literals | Centralized exact legacy values; no new route exposure |
| Incomplete/stale docs | Six source-backed docs refreshed, 22-section leaf map; no false release claim |
| Route coverage gaps | Extended two persisted specs; executed isolated hash-matched route checks |
| Host dependency inventory | Removed unused OWNER_URLS import contract; remaining dependencies recorded |
| Legacy reference closure, auth and portability | Open; no deletion or claim of production readiness |

Physical ledger: 3 sample component paths, 3 route-consuming component edits, config, host inventory, 2 canonical route boundaries, 2 test specs, 6 documents = 18 paths. 4 additions and 14 modifications. Candidate tree and branch HEAD must be checked at commit. Prior checkpoint evidence follows, retained as historical record; earlier planned counts and pending flags describe their own baseline, not this consolidated state.

<details>
<summary>Historical RBG-S07A–S07D source records</summary>

# Staff directory — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S07A, RBG-S07B, RBG-S07C and RBG-S07D.

## RBG Closure Ledger
| Finding | Bounded resolution |
|---|---|
| F01 All Staff business screen directly in legacy route | Relocated |
| F02 Managers business screen directly in legacy route | Relocated as role view |
| F03 Cooks business screen directly in legacy route | Relocated as role view |
| F04 Duplicate sample collection, search, table and modal code | Consolidated with view-specific behavior |
| F05 Missing canonical leaf entry and domain shell | Created |
| F06 Legacy literal navigation paths and missing typed route map | Typed config, sidebar and temporary redirects established |
| F07 Missing master/leaf documentation | Partial source-based documents added |
| F08 Missing host dependency inventory | Added; standalone compilation unverified |

## Autonomous Submodule Physical File Ledger
| Category | Planned physical files |
|---|---|
| Business component | 1 |
| Leaf route | 1 |
| URL config | 1 |
| Host contract | 1 |
| Leaf documentation | 3 |
| Domain documentation | 3 |
| Domain layout and redirect | 2 |

## Preserved behavior
- Same sample collection, name/ID search, salary, property, role, contact/status table, row controls and empty state. All Staff shows all rows; Managers exact Property Manager match; Cooks substring Cook match (includes Head Cook).
- All Staff modal shows Name and Role fields; manager/cook modals show only Name with original placeholders. Original fixed creation defaults retained: New Employee and New Manager with Property Manager role and 20000 salary; New Cook with Cook role and 15000 salary. Existing local ID generation and independent state preserved by keyed remount.
- Existing service-backed Team pages and service remain unchanged. No live provisioning or payroll mutation introduced.

## Canonical Rules Verification Sweep
- Planned 17 changed paths (pre-commit tree diff required); exact source specialization modulo trailing whitespace required. No build/runtime verification claim.
- Existing form fields are not connected to local save; View/Edit controls have no handlers. Local demo rows are not authoritative staff accounts. Original random ID generation can collide; raw styling and ts-nocheck remain.
- One executable component, not final five-gate qualification. No artificial submodules for role filters. Query-specific active sidebar styling remains an existing gap.
- Existing Team account provisioning uses an insecure default credential fallback and browser-store services; no new exposure or changes in S07A. Backend authority, schema, localization, UI tokens, complete 22-section docs, isolated harness/MSW, build/typecheck and runtime pending. AGENTS.md requires installed Next.js docs; unavailable through connector.

Baseline: `f74c3593a2c64ea9951e3b27253b2d2394bcb42f`. Planned workload 17 changed paths including 3 legacy deletions. All three physical ledgers are partial checkpoint records, not final delivery certification.

## RBG-S07B — Service-backed Team Directory

### RBG Closure Ledger
| Finding | Resolution |
|---|---|
| F01 Team list business component at legacy root | Relocated |
| F02 Embedded filter UI | Extracted locally with original callbacks |
| F03 Embedded member card and role presentation maps | Extracted locally |
| F04 Missing canonical Team view dispatch | Added without changing sample views |
| F05 Missing typed Team route | Added |
| F06 Legacy Team root business rendering | Query-preserving redirect, import adapter retained |
| F07 Host dependency inventory missing for Team | Updated |
| F08 Domain, leaf and theme records incomplete for Team | Updated, partial |

### Autonomous Submodule Physical File Ledger
- Four business components: original sample Main, TeamMain, TeamFilters, TeamCard. Three new executable files; below recommended 5–20 target, no padding. Existing leaf route/config/contract and documentation retained or updated.

### Canonical Rules Verification Sweep
- Original Team session-based list read, name/phone search, role/property filters, URL q/page sync, page reset, nine cards per page, loading skeletons, empty state, profile links and Add Team Member controls preserved. Card/filters use existing props and callbacks; no new data source, service mutation or account creation implementation.
- Existing Team main source is reconstructed with extracted sections and import/identifier normalization. Pre-commit persisted source/tree checks required. Existing sample component unchanged. Legacy root redirect retains query parameters; view is forced to team. Hook clones current query parameters, so view is retained during URL synchronization.
- Original role colors and icons retained. Existing card detail link and create link point at legacy /owner paths; these were not verified as working, and intentionally not activated or rewritten. Actual legacy create/details routes and service remain unchanged. No new Team sidebar item until verified authorization and provisioning repair. Direct canonical route remains existing workflow relocation, not production access approval.
- P0: existing client-side mock session/tenant guard and insecure credential fallback in Team provisioning remain. Directory data uses local browser-store service and owner-context dependencies; no verified backend authorization or entity lifecycle. Existing raw styling, typing suppression and cross-domain dependencies remain. No real account creation or payment execution.
- Build/typecheck, runtime, standalone harness, five-gate qualification and complete docs NOT_VERIFIED. AGENTS.md installed Next.js guides unavailable through connector.
- Baseline: `01dd9364f90010bced2ae6bfa9ca8ed6f7974bfb`. Planned workload 11 changed paths. Temporary legacy adapter remains pending reference closure.

## RBG-S07C — Staff Details

### RBG Closure Ledger
| Finding | Resolution |
|---|---|
| F01 Legacy detail business component outside owning leaf | Relocated with compatibility export |
| F02 Embedded profile banner | Extracted as local profile component |
| F03 Embedded employment panel | Extracted as local employment component |
| F04 Embedded assigned branches panel | Extracted as local branches component |
| F05 Embedded permission matrix | Extracted as local permissions component |
| F06 Missing canonical dynamic entry | Added under staff_directory/[id], legacy dynamic route redirects |
| F07 Literal back navigation and missing typed details route | Canonical Team back links and encoded detail route builder |
| F08 Incomplete details documentation and host inventory | Updated partial artifacts |

### Autonomous Submodule Physical File Ledger
- Nine executable components: four existing directory components plus DetailsMain, DetailsProfile, DetailsEmployment, DetailsBranches and DetailsPermissions. Two canonical route entries (directory and [id]), existing config/host contract and documentation trio. No separate details capability or new mutation introduced.

### Canonical Rules Verification Sweep
- Original loading, missing-profile state, read-by-user-ID lookup, profile initials/contact, role, salary, shift, join date, property assignment list and five read-only permission indicators preserved. Main owns lookup and derived assigned properties; presentation panels only receive props. Back controls now open canonical Team view rather than legacy redirect. Legacy actual dynamic route preserves ID and incoming query params. Original Team card link and all creation flows unchanged.
- P0: getTeamMemberById looks up user/profile by user ID without owner scoping. Existing owner guard is client-side and no server authorization is verified. Do not activate the unverified /owner/team/:id alias or replace card link with a newly reachable route until dedicated access-control repair. This relocation is not a security fix or production access approval. Existing direct legacy access is preserved, not tested with actual personal data. No permission or account mutation in this screen.
- Existing nullable and unknown data handling, styling, typing suppression and accessibility gaps remain; backend contract, isolation harness, full docs, build/typecheck and runtime NOT_VERIFIED. Route-level loading/error migration still pending. Installed Next.js guides unavailable through connector (AGENTS.md).
- Baseline: `a959426aa8e98a96e4a8df56d9b5fb7ba9d4161f`. Planned 13 changed paths. Pre-commit persisted section reconstruction and route/tree checks required; no runtime claim.

### S07C verification follow-up
- Checkpoint reviewed: `904e23636d8e2ae5a43b650e8893024abfc64d2a`. Original S07C baseline: `a959426aa8e98a96e4a8df56d9b5fb7ba9d4161f`.
- All 13 checkpoint paths read back. Each extracted panel matches the original JSX after whitespace normalization; reinserting all four panels reconstructs the original main body exactly after the two intentional Team-back route substitutions. No application rendering or service logic changed in this follow-up.
- Added two prefixed regression specs under `tests/`: URL config (four cases) and legacy redirect compatibility (three cases; test-only import of the temporary legacy route). Explicit empty API contract distinguishes the current browser-store service from an HTTP API; no endpoint is invented.
- Isolated verification: Node 22.16.0 / TypeScript 5.8.3 executed seven matching contract cases using the candidate URL config and original legacy redirect transpiled to CommonJS with a redirect mock: 7/7 passed. Strict isolated config typecheck passed. This is not a Vitest, Next.js, browser or repository-wide typecheck result.
- Physical ledger: nine existing business components, two route entries, one config, one host inventory, three leaf documents and two new test specs. S07C cumulative planned workload 16 distinct paths against the original 18-path ceiling (six follow-up edits, of which three were already in the original checkpoint).
- Canonical `[id]/` remains route-entry-only. No new submodule, empty scaffold, sidebar entry or profile-link activation. Domain layout introduces the staff navigation wrapper; visual parity is not browser-verified.
- GitHub combined status at the original baseline and partial checkpoint reported Vercel failure; no push workflow run was returned. Full install/build/lint/typecheck, Vitest, runtime, standalone portability, backend authorization and 22-section document completion remain NOT_VERIFIED. The repository checkout is unavailable (GitHub DNS/network restriction), as are the installed Next.js guides required by AGENTS.md. No Next.js route or React code rewritten in this follow-up.
- Existing unscoped lookup and client session trust remain P0 risks; do not treat the route contract or mocks as authorization. No production access approval; retain PARTIAL / NOT_VERIFIED.

## RBG-S07D — Staff Creation Wizard (structural checkpoint)

Baseline: `5898849312744c5ab18851b71efbb60fe299a766`. Status: PARTIAL / NOT_VERIFIED.

### RBG Closure Ledger
| Finding | Bounded resolution |
|---|---|
| F01 Create workflow outside owning Staff Directory | Move all seven existing React components into local `components/`, rename filenames, primary exports and prop interfaces with OwnerStaffDirectoryCreate prefix |
| F02 Legacy PascalCase component folder | Delete seven original source paths; no new component facade or duplicate business implementation |
| F03 Create route not owned by canonical leaf | Add route-only `create/page.tsx`; existing `owner_team/owner_create/page.tsx` redirects with query values preserved |
| F04 Literal back/cancel links | Three existing links now use typed Team view; role login handoff strings intentionally unchanged |
| F05 Missing create URL contract | Extend existing ROUTES with `create`; empty API contract remains because no staff HTTP API is verified |
| F06 Incomplete architecture evidence | Append bounded source-backed migration ledger; domain/host/forbidden/theme records and new persisted test specs deferred by the 18-path ceiling |

### Physical file ledger
Seven source additions + seven source removals (count both sides of every move), one new canonical route, one updated old route, one updated URL config, one updated leaf feature record = **18 distinct physical paths**, no separate create submodule. Sixteen business components in Staff Directory after migration (within the 5–20 target, not full autonomy certification). Existing [id] and create folders are route-entry-only. Existing legacy directory loading/error files remain; equivalent route boundary behavior and parent staff navigation wrapper are not browser-verified.

### Source-preservation and verification sweep
- This existing screen is a single form, not a multi-step state machine: personal details/role, property assignment, credentials, employment terms, manager permission checkboxes, then success display. Original initial values, native required/minimum constraints, property toggle and selection requirement, manager/cook role choices, permission toggles, submit/error/loading behavior, success credential display/copy and local service call are unchanged. No new account created or credential submitted during verification.
- All seven candidate component sources reverse exactly to baseline text after undoing identifier/path changes and three intentional canonical Team back/cancel links. Existing import targets checked against full untruncated baseline tree plus the seven candidate paths. Component lines remain below 300. Original Team service, role guard, shared host context, Team card/link sources and S07A–S07C tests are unchanged.
- Local Node 22.16.0 / TypeScript 5.8.3 checks: 11/11 isolated URL/redirect/syntax checks passed (canonical create, team, list, managers, cooks, encoded detail ID, empty HTTP contract, legacy empty/repeated/encoded/undefined query cases, canonical route transpile). Strict isolated config typecheck passed. Redirect function was exercised with a mock, not Next.js. The three verified candidate file blobs must match local Git hashes before commit.
- Full branch-wide content reference closure is NOT_VERIFIED: existing intra-wizard references and old route entry are resolved; code search returned zero hits even for known existing names and cannot establish absence of other consumers. No compatibility facades added. Full repository checkout blocked by GitHub DNS resolution; installed Next.js AGENTS.md guides, full build, ESLint, full typecheck, Vitest and browser execution not available. No new persisted tests due path ceiling. Full docs, token compliance, standalone harness, role login handoff, route loading/error parity and server authorization remain NOT_VERIFIED.
- Existing real source route `/frontend_owner/owner_team/owner_create` is preserved by redirect. Canonical `/frontend_owner/owner_staff/staff_directory/create` uses the same parent OwnerRequireOwner client guard; no new sidebar, no activation of currently unresolved `/owner/team/create` or detail aliases. The static segment create is reserved; existing service-generated user IDs use usr_ prefix.
- P0 inherited security: localStorage/demo session, plaintext credential field/display/clipboard, browser-store persistence, fallback temporary password, lack of verified server authorization/tenant isolation, and nontransactional account/profile/audit writes. Manager permission state persists when switching to cook; backend enforcement and first-login behavior not verified. Structural migration only; not an access-control or credential-security repair, and not production approval.


</details>


### S07F follow-up — credential UI rule closure
- Previous S07F commit `446629de95a581335d386a283c8572fb12afe7e5` verified as branch HEAD. Its 13 physical paths remain the cumulative baseline against S07E. Re-ran the same 26 isolated service cases on the exact matching OwnerTeam blob `404946bb4e4e53707c3f6ea457953bbc2ac08c65`: 26/26 passed.
- Rule 23: typed credential input, associated labels, masked default, native minimum length and accessible non-submit Eye/EyeOff toggle. Rule 47: removed password clipboard handler, icon, and success/error alerts entirely. Explicit reveal/hide and existing return link remain; success copy now accurately identifies demo first-login flag rather than verified server enforcement. No automatic reveal. Two raw color usages replaced with existing primary-subtle and success-bg tokens. This deliberately removes an unsafe UI operation, not the legitimate onboarding flow.
- Node 22.16.0/TypeScript 5.8.3: 9/9 isolated JSX render/handler checks passed using mocked React state/JSX, Link and icons (not actual browser). Tested source hashes: credentials `0a70102c6fe270096d7d0c7ca529dcab98f65258`, success `c0fe81fd121e11d88e3e51e789ceb1b55ea9aaf7`. Added three authored React Testing Library cases in OwnerStaffDirectoryCredentials.test.tsx; not executed with actual dependencies.
- Cumulative physical scope from S07E: 15 paths (13 previous + two new paths: theme document and component test; existing component/docs edits reuse prior paths). Full clone still fails DNS; AGENTS.md installed Next.js documentation, full typecheck/lint/Vitest/browser and cross-feature integration remain unavailable. No server auth, secure password storage, transaction, first-login enforcement or production readiness claim. No live account created.



### RBG-S07G — Backend contract and secure provisioning readiness (2026-12-09)

Baseline: `28a24605e93a8188879d23cb46890120aad38e51`. **BACKEND_CONTRACT_MISSING / PRODUCTION_NO_GO.** The untruncated repository tree was inspected (frontend Next.js project; no staff server route, generated OpenAPI client, backend service/database schema or migration tree identified). Absence in this repository is not proof that an external backend does not exist.

| Required capability | Inspected evidence | Readiness / required authoritative backend evidence |
|---|---|---|
| Login/register/verify | src/app/api/auth/{login,register,verify}/route.ts previously identical GET success and POST 201 echo of submitted JSON without validation or database/session writes | S07G replaces existing placeholders with explicit 501 failure, no-store, null data, unique requestId and no body parsing/echo/cookie. No authentication service introduced. Need real documented login, enrollment and verification contracts. |
| Session enforcement | src/proxy.ts reads but does not verify session cookie, passes requests through, writes fixed mock tenant header on response; matcher excludes API routes. OwnerRequireOwner/OwnerPropertyContext seed/accept local session. | No verified server session, tenant identity, expiry, revocation, rotation or CSRF policy. Need backend-verified session, scope and cookie transport. |
| Transport | src/lib/api/apiClient.ts reads localStorage bearer token; src/config/env.ts defaults to localhost API; src/lib/types/api.types.ts uses permissive envelope | No verified deployed API base, tenant header policy, credentials/CSRF handling or tenant cache reset. Shared transport unchanged to avoid unverified cross-role regression. |
| Staff CRUD | OwnerTeam.ts uses USERS, STAFF, PROPERTIES, AUDIT_LOGS via src/lib/storage/db.ts; local owner/profile/property validation from S07F; API object empty | No staff HTTP route in inspected tree. Need real scoped list/detail/create contracts, validation and server policy. No fabricated PATCH/DELETE endpoints. |
| Credential hashing / enrollment | OwnerTeam creates plaintext demo user; ManagerAuth/StaffAuth compare plaintext; their login methods accept optional password and only compare if truthy; changePassword looks up supplied user ID without server verification | No password hashing, one-time invitation, rate limit or secure credential lifecycle established. These cross-role authentication defects require their own bounded repair; no client hashing or fake invitation introduced. |
| First login | ManagerFirstLoginMain/StaffFirstLoginMain call local changePassword, update local session and navigate; manager/staff role guards trust session flags, legacy redirects not verified; actual frontend role route trees exist, but legacy handoff paths are not established in next.config.ts | Flag is not authoritative enforcement. Need server challenge, authenticated password change, revocation/rotation, verified route mapping and browser integration. Do not activate unresolved aliases. |
| Transactionality and idempotency | OwnerTeam.ts separately inserts user, profile, audit record; db.ts localStorage wrapper has no transaction; duplicate email check is not concurrency safety; no verified mutation key contract | Need atomic transaction with scoped uniqueness and durable audit, server idempotency semantics and retry/replay tests. No compensating client writes or fake success. |
| Deployment containment | Existing browser-store demo can still be invoked, including hosted build; no verified environment boundary for Owner Staff. | Demo warning added before input and on success, not a production gate. Preserve existing synthetic demo workflow; production deployment with real data must remain blocked until a verified containment policy and backend exist. |

Scope decision: three existing shared auth route files explicitly hardened because they report false authentication success and reflect input; this is the only shared server change, not a new contract or route. All GET/POST methods and paths retained; callers relying on false 2xx will now receive 501. Other placeholder endpoints and shared proxy/transport, role guards, manager/staff auth, payroll, local persistence and route aliases are intentionally unchanged. No evidence of legitimate server-side authentication through those stubs. Full consumer search/build unavailable; cross-role integration remains unverified.

Staff CreateMain now discloses browser-only plaintext storage before data entry; CreateSuccess explicitly identifies demo account, unverified legacy login path, and absence of verified server sign-in/invitations/first-login enforcement. Masking/reveal and return navigation preserved, no credential clipboard. No change to provisioning business logic, role options or route destinations.

Verification (actual isolated execution): Node 22.16.0 / TypeScript 5.8.3 transpiled identical auth handler source and executed native Request/Response for six method/path combinations, 45/45 assertions (501, no-store, no cookie, no body consumption/echo, failure envelope, unique UUID and malformed input). Strict standalone TypeScript check passed. Tested blob fcf78ec5756b0918b7b4fd6e769ae4b30d0b8f1b assigned to all three routes. Existing S07F service regression re-run 26/26 on unchanged blob 404946bb4e4e53707c3f6ea457953bbc2ac08c65; updated credential render/handler harness 10/10 on exact blobs 0a70102c6fe270096d7d0c7ca529dcab98f65258 and 9cb6507fe0479ea676af46359c689e125fd7b68b (mocked React/JSX, not real browser). Main/success source reconstruction confirms only intended disclosure changes. Added nine authored auth route tests and amended existing credential test; no installed Vitest run. Checkout fails DNS; AGENTS.md installed Next.js docs unavailable. Native Web Response only, no new Next-specific API dependency; actual Next route/build/runtime, cross-feature regression and full typecheck/lint remain NOT_VERIFIED.

Release entry criteria: obtain authoritative versioned backend spec and server implementation evidence for login/session, tenant scope, staff read/create, property eligibility, permitted role grants, secure invitation/password lifecycle, transactional audit, idempotency and error envelope; verify HTTP-only cookie/CSRF or explicitly approved transport, scoped query keys and purge; demonstrate 401/403/404/409/422, cross-tenant denial, revoked session, duplicate/replayed mutation, partial-write rollback, expired/reused invite and first-login enforcement using synthetic data in server integration tests. No real credentials or accounts tested. No production authorization, hash storage or invitation claims. Keep OWNER_STAFF_DIRECTORY_API empty until verified contract; do not consume 501 auth stubs as a working backend.

Physical ledger: three existing shared auth routes, one new auth regression spec, two demo UI components, one existing credential regression spec and four documentation files = 11 physical paths. All other source unchanged. 



### RBG-S07H — Type safety, state management and validation repair

Baseline: `20d1766f4299135b4ef048fa22c7f9c6d4560c1b`. Status: **BOUNDED_SOURCE_REPAIR / HOST_RUNTIME_NOT_VERIFIED / PRODUCTION_NO_GO**. The interrupted first attempt prepared three verified core blobs but did not advance the branch; resumed from unchanged baseline.

| Repair | Source evidence |
|---|---|
| Form contract | types/owner_staff_directory_create.types.ts: typed role, permission key, local DTO state, property option, success and validation result. Empty salary represented explicitly instead of silently coercing to zero. |
| Validation | utils/OwnerStaffDirectoryCreateValidation.ts: independent default state; owner, role, identity, email, minimum password, owned non-deleted properties, finite safe non-negative integer salary, valid calendar date and shift; deduplicate assignments; clear permissions across role transitions and for non-manager submission. |
| State/orchestration | hooks/useOwnerStaffDirectoryCreate.ts: transient owner-keyed form/success state; reset on observed owner change; recheck active local owner immediately before service call; reject repeated successful submission; clear form password after success; allow retry on failed call; sanitize unexpected exception messages. This is a local synchronous duplicate-submission guard, NOT durable server idempotency. |
| Create UI | Main delegates to hook (170 to 82 source lines); PersonalDetails, EmploymentTerms, ManagerPermissions and PropertyAssignment consume concrete types; native inputs/validation, roles, default values, existing demo disclosure, handoff and route destinations retained. Error alert is accessible. |
| Team/detail UI | Retain owner/route keyed snapshots; exclude deleted properties; restrict visible property filter to current owner's active options, fall back to all when selection is no longer valid; reset role/page on observed owner changes; bound displayed page to result range; absent owner does not expose Team actions. Shared URL search behavior and host property provider unchanged. |
| Suppressions | Remove ts-nocheck/ts-expect-error from ten modified leaf source files, explicit any from role icon map, and unsafe form casts from modified components. No suppressions added. Existing unrelated inline props, legacy host service/context, remaining logic in list/detail/sample and global TypeScript/lint issues are not certified. |

Intentional validation differences: blank/invalid salary is rejected rather than parsed to zero or truncated; invalid date and foreign/deleted property selections rejected; switching away from manager clears grants; unexpected errors do not display internal diagnostic text. Existing service-level S07F checks remain independent; neither UI checks nor demo storage are server authorization. No new API, route aliases, store, credentials, or live account operations. Existing S07G fail-closed auth handlers and demo-only warnings retained.

Architecture evidence: Rule 6 extraction of creation orchestration, Rule 7 typed form contracts, Rule 57 source suppressions removed in touched files; no new browser-storage access (Rule 58). React Hook Form v7, Zod and resolver are declared in package.json, but unavailable locally without checkout/dependencies. Rule 15B migration is DEFERRED_TO_HOST_RUNTIME: typed pure validation is an interim, documented exception, not a substitute for mandatory RHF/Zod integration. Full type isolation, module-level schemas/i18n, unsaved changes guard, local session subscription and global property/URL state behavior remain open. Server contracts, secure provisioning, CSRF and tenant isolation remain blocked per S07G. No fabricated endpoint, TanStack server query or fake backend contract. AGENTS.md inspected; installed Next.js guides unavailable because checkout DNS failed; no new Next-specific APIs or routes used.

Executed on Node 22.16.0/TypeScript 5.8.3: 20/20 grouped validation/hook checks (mock React state/effect and service adapters); isolated strict tsc passed with limited host declarations. Exact tested hashes: types ffd62b1254cfbd33ad207db90ff650073d0e08bb; validation 7d194c3f9a3b2817d1b416867bcad3d3030db70b; hook 9f3eceac11e80a03ab457eb276c7124f77d21494. Re-ran 26/26 S07F service checks (404946bb4e4e53707c3f6ea457953bbc2ac08c65), 45/45 S07G native Request/Response assertions (fcf78ec5756b0918b7b4fd6e769ae4b30d0b8f1b), 10/10 unchanged mocked credential UI checks (0a70102c6fe270096d7d0c7ca529dcab98f65258, 9cb6507fe0479ea676af46359c689e125fd7b68b). Total 101 isolated grouped checks/assertions, not a full application suite. Added eight validation and six hook Vitest cases; actual installed Vitest, React rendering of newly integrated form, full typecheck, build, lint and browser tests NOT_VERIFIED. Candidate source and complete tree comparison before commit; full checkout unavailable. Host follow-up: npm ci; npm exec tsc -- --noEmit; npm run lint; npm run build; npm exec vitest -- run src/app/frontend_owner/owner_staff/staff_directory src/app/api/auth/tests; exercise create/list/detail, owner switch, blank salary, role transitions, double submit, stale property filter and back navigation in synthetic-only browser environment.

Physical ledger: 3 new core files, 11 modified leaf components/route boundaries, 2 new tests and 2 modified docs = 18 paths (5 added, 13 modified). No other changes. The current checkpoint is a bounded partial architectural repair, not Rule 15B or production qualification.



### RBG-S07I — Owner Staff theme, accessibility and UI compliance repair

Baseline: `c1f052ee5f0ab81b419fc59f90050547c8d9ffa1`. **BOUNDED_UI_REPAIR / HOST_RUNTIME_NOT_VERIFIED / PRODUCTION_NO_GO**. Inspected all 18 leaf components plus parent layout, loading/error source inventory, actual globals.css and Tailwind aliases. Strict 18-file scope prioritizes list PII, stable sample rows, modal/form labels, semantic palette, null handling and responsive list/details. No staff service, auth, hook, validation, route config, permission grant, storage or provisioning code changed. No new route exposure or real data operation.

| Finding / rule | Bounded repair |
|---|---|
| Rule 43: raw phone in lists | Leaf-local maskSensitiveData: only final four digits for normal numbers, no digits for short/malformed inputs, en dash for missing. SampleTable and TeamCard render masked phones. Full phone/email retained only in existing owner-scoped detail display; search-by-phone retained. No shared approved masking helper found in tree. This is presentation only, not data isolation. |
| Rule 55: sample row index key and collision-prone random ID | Stable staff.id key, functional state update with nextSampleStaffId; no new persistence. Existing fixture values and predefined Save semantics unchanged; modal explicitly explains demo behavior. |
| Rule 18: modal/labels/keyboard | Native showModal dialog, accessible title/description, Escape via onCancel, restore prior focus on cleanup; labelled fields, role fieldset/legend, visible sample actions marked disabled because they previously had no handlers; no synthetic edit/profile implementation. Form labels and filter accessible names, labelled back link. Actual browser focus/keyboard behavior not verified. |
| Rule 78: nullable display | Leaf-local displayValue and displayStaffDate; en dash on blank/missing/nonfinite/invalid date; zero salary preserved. Team card role fallback and detail employment/contact display; permission matrix has explicit granted/not-granted demo text. Team date display uses en-IN for consistency. |
| Rule 29/64: theme/motion/responsive | Replace literal colors in touched components with verified host aliases; foreground instead of dark brand text, semantic status backgrounds; responsive select grid, wrapping cards/contact, bounded scrollable native dialog, motion-safe animations. No token invention. |
| Rule 9/48/68: loading/empty | Team loading skeleton and labelled status, detail loading/status, sample table five-column empty row with caption/header scope; property empty status. Dedicated shared empty component and route-level branded skeleton/error remain deferred; no new behavior when data empty. |

Changes: 14 existing UI components, one new display utility, one new display regression spec, two modified leaf documentation files. Exact 18 paths (2 added, 16 modified). Domain docs and leaf forbidden unchanged due ceiling; leaf theme contract updated. No changes to shared host infrastructure, new dependencies, route aliases, or credential handoff. Original sample modal inputs are nonfunctional fixtures and remain so; explicitly disabled no-op sample actions rather than fabricating features. Legacy role labels remain local and not server grants.

Actual checks: Node 22.16.0 and TS 5.8.3 strict noUncheckedIndexedAccess isolated typecheck for exact display utility blob 1897981e00a7fbe28f88f0a18c5bf95cdf148683; 14/14 executed assertions including masking, short/malformed phone, missing/blank/zero/nonfinite display, date validity and 1000 repeated ID allocations. Re-ran unchanged exact S07F (26), S07G (45 auth + 10 credential UI), S07H (20 form/hook) harnesses; 101/101 unchanged isolated checks/assertions, total 115. Six authored Vitest/RTL cases (four helper, two sample table), not executed in real Vitest. Candidate readback: 40/40 static source assertions passed across 14 UI components (raw palette/suppression scan, size, list keys/masking, labels, native dialog wiring, owner scope, unchanged navigation references, callbacks and loading/empty announcements); these are source assertions, not browser tests. Complete Git tree scope checked before commit. No claims of actual React rendering of the new UI, browser dialog/focus behavior, full app typecheck, build, lint, viewport/contrast, CLS or full suite PASS. Clone DNS failure still present; installed Next.js guides (AGENTS.md) unavailable. No new Next-specific APIs introduced.

Open: remaining CreateMain/CreateCredentials/CreateSuccess and DetailsBranches visual details, route loading/error, leaf-wide token/spacing/a11y, dedicated empty state, shared Pagination, actual 7-viewports/contrast/keyboard/axe, list search query can include phone/name in URL via existing useTableSync (documented privacy risk, not removed here to avoid changing shared behavior), host approved masking/display contracts, existing full client storage/authorization blockers. Production remains no-go. Host verify: npm ci; npm exec tsc -- --noEmit; npm run lint; npm run build; npm exec vitest -- run src/app/frontend_owner/owner_staff/staff_directory; browser keyboard tab/Escape/focus restoration, reduced motion, PII DOM inspection, list filter/page and all seven widths in light/dark. No live credentials.


### RBG-S07J — Dependency isolation and portability repair

Baseline: `acfd13b493f083fb448a92b5e5b6c02d5c617fce`. **BOUNDED_DEPENDENCY_REPAIR / PRESENTATION_PREVIEW_AUTHORED / PORTABILITY_NOT_VERIFIED / PRODUCTION_NO_GO**.

| Boundary | S07J evidence |
|---|---|
| Production Team service | One narrow leaf-owned typed bridge at api/owner_staff_directory.host.ts. Four synchronous operations delegate to actual OwnerTeam; no reimplementation, session fallback, transport or endpoint. Existing shared service and payroll consumers untouched. |
| Feature-owned contracts | Local StaffRoleType, StaffShift, StaffPermissions, CreateStaffDto, minimal TeamMember and TeamPort. Create form and validator import leaf types. Ten consumer transformations reverse exactly to baseline, with only imports and equivalent bridge calls changed. Structural types are local demo/presentation shapes, not backend DTO guarantees. |
| Host stubs | Explicit TeamPort, property options/selection, Pagination and table-sync signatures; no parent typeof imports in host-stubs.d.ts. Not ambient host-path declarations; intentionally avoid global declaration shadowing and false compile claims. Full standalone ambient contract is still open. |
| Mock ownership | Original four sample rows and predefined additions relocated to module-owned fixture factories; values, role filters, ID allocation, functional insertion, masking and non-persistent semantics retained. Separate synthetic preview member. Service-backed Team list never receives fixtures. |
| Preview isolation | Test-only harness imports real leaf sample table and detail presentation components. Five local presentation modes plus unknown fail-closed. No production adapter, session, storage, host provider, network or route. No create/real account workflow in preview. |
| Remaining host deps | Production bridge imports OwnerTeam, which depends on OwnerSession, db/storage keys, ID generator and host user/property models. Three Main components still use host property context; TeamMain uses host Pagination/useTableSync; TeamFilters retains type-only StaffRoleType import. Next routing/Link, global theme, React/Lucide remain. Legacy integration/security tests intentionally reference real host sources. SampleTable/SampleModal still have inline prop types. Full feature firewall and ZIP portability remain unverified. |

Rule 75/75D requires feature-owned realistic MSW scenarios for real frontend request contracts. No Staff HTTP route exists in verified repository; API config remains empty and existing auth stubs fail closed. No MSW handlers, fictional URLs, fake server errors or new global mock registrations. Local harness state modes do not satisfy the five HTTP scenario gate. Full form, filter, mutation, timeout and actual authorization integration tests remain open. The 8/8 portability checklist remains 0/8 fully verified release gates, not a source completion score.

Actual execution: Node 22.16.0, TypeScript 5.8.3. 26/26 S07F original service checks and 7/7 new bridge checks executed against the exact unchanged service blob 404946bb4e4e53707c3f6ea457953bbc2ac08c65 with synthetic storage/session adapters (owner scope, foreign property/actor denial, redaction, create/audit, switch). 20/20 S07H validation/hook checks re-run through actual candidate bridge with mocked React state/effects and service adapter. 10/10 fixture and preview checks on actual fixture/display/harness source (mock JSX and presentation components, not React DOM). 45/45 S07G auth and 10/10 unchanged credential UI checks rerun. Total 118 grouped isolated checks/assertions. Strict core TypeScript check passed on actual OwnerTeam source and candidate bridge/types/fixtures/validation/hook/display with limited host dependency declarations, not full host or standalone JSX typecheck. Tested local hashes matched candidate: types de536215c162792d34f880a2e63847e4cb2f6dca, bridge 14aab46a265ed6ccea1082fee226750ae8213867, fixtures c328995932d0a177cd3732c17a1f090451a8ae26, harness cbe1e236e274d5d25d81180c2cc420e9264a5018, create hook 1ae1897096cc26341fc5ed363241ad39a5cb3815, validation f3ae723923f0c3eaaddfa8c8cb64d518749d10ee, create types d01afaae08ac63b404b4dc862d463aaba3712de3. 10/10 exact source reconstruction comparisons passed. Five new authored RTL/Vitest cases not executed. Full host checkout DNS failed; AGENTS.md installed Next guide unavailable; no new Next API. No standalone packaging, actual React DOM, MSW, browser/viewport, complete host typecheck/build/lint or live backend claim.

Physical ledger: 5 additions (local types, bridge, fixtures, harness, test), 13 modifications (10 consumers, sample Main, host contract, leaf feature document), exactly 18 paths. Domain documentation and leaf forbidden/theme unchanged due budget. No changes outside leaf or to existing service/auth/routes. Rule 15B, full security, PII search URL, UI and portability blockers from earlier checkpoints remain. Do not deploy real staff data.


### RBG-S07K — Form architecture and runtime verification

Baseline: `486fd41cc1d96cca3119d23192c8ffb6097ecc8f`. Status: **BOUNDED_FORM_REPAIR / RULE_15B_DEFERRED_TO_HOST_RUNTIME / PRODUCTION_NO_GO**.

- Actual package.json and lockfile inspected: React 19.2.8, RHF 7.87.0, Zod 4.5.4, @hookform/resolvers 5.9.1, Next 16.3.3, Vitest 5.0.0, RTL 16.3.3. These are declared/locked, not locally installed. Git remote checkout failed DNS; npm cache did not contain the required form/runtime packages; module resolution for React, RHF, Zod, resolver, Next, Vitest failed. AGENTS.md installed Next guides unavailable. Do not claim Rule 15B (mandatory RHF v7 + Zod + resolver, schema-in-schemas, i18n validation keys, formState.isSubmitting) compliant. No speculative library integration introduced.
- Typed validator now collects field errors for identity, role, email, password, assignment, salary, joining date and shift, rather than only returning the first failure. Keeps first message for summary; native HTML constraints retained. Form onInvalid exposes field errors even when browser constraints prevent submit. After first attempt, errors re-evaluate as fields change; no submitted values or secrets in messages. Existing service errors remain sanitized summary errors, not server schema errors. Existing property authorization and active owner recheck remain at service and hook. No HTTP, endpoint, session, credential storage or permission grant changes.
- Accessible aria-invalid and aria-describedby associations on labelled fields and role/property fieldsets; visible error text; owner keyed form/credential state unchanged; duplicate submit guard retained. Header copy explicitly describes demo; CreateMain/credentials/success use existing theme foreground and primary-subtle/border tokens, wrap actions and long handoff values, keep masked password, private explicit reveal, no clipboard and existing paths. No change to legitimate submission destinations or roles.
- Rule 79 bounded local dirty guard: compares form fields, assignment order-independent and permission values; resets on observed owner change and successful creation. Registers beforeunload and document capture click only while dirty. Ordinary same-origin anchor navigation (including cancel/back/sidebar link) prompts; decline prevents navigation, confirm allows; ignores modified clicks, new tabs, downloads, same-document fragments and external links (browser exit handled by beforeunload). Removes listeners on cleanup/clean state. Does not hook arbitrary router.push, history traversal/popstate, mobile browser termination or every same-tab owner mutation. Native dialog and actual Next Link integration require browser verification. No history monkeypatch. No global guard or persistent draft. Full Rule 79 and sample modal dirty-state coverage remain open.
- Actual Node 22.16.0 / TS 5.8.3 execution: strict isolated tsc (noUncheckedIndexedAccess, limited host declarations) passed on actual service and candidate core. 26/26 validation/hook checks, 7/7 guard checks with mocked DOM/effect adapters; 26/26 unchanged service checks, 7/7 bridge checks, 10/10 fixture/preview checks, 45/45 auth assertions, 11/11 updated credential UI checks with mocked JSX. Total 132 isolated checks/assertions (not real React DOM or full application). Exact tested candidate hashes: create types 8fe5b7ec15fdbc6532a25234d34ea458fb82d192, validator e320a503f321b07388578b9d708c1cb26815a20c, create hook 2eb760c5f5c2310a171b6a1d00a3dfc704ac96c0, unsaved guard b7553f247ff8e434ef629a927a6e9a7b1a39c490, credential component 3348265c7392e863847b524109b8b48c1b332d54, success ffc71bac9640d0d3061e7d6faa7dde59165ddfbc. Eight additional authored Vitest/RTL cases across four specs, not run with actual runtime dependencies. Full JSX typecheck, Next build, lint, Vitest, browser navigation/contrast/keyboard and standalone ZIP remain NOT_VERIFIED. No real credential/account operation.
- Required next host verification: npm ci; npm exec tsc -- --noEmit; npm run lint; npm run build; npm exec vitest -- run src/app/frontend_owner/owner_staff/staff_directory src/app/api/auth/tests. Then actual RHF v7/Zod resolver migration with typed schema and i18n, preserve field/property/role validation, owner-scoped reset and secret masking, ensure native and Next navigation dirty-state coverage and run browser regressions. No qualification until verified. S07F–S07J server, tenant, storage, route and portability blockers remain.
- Physical scope: four core source files (one new guard), six existing creation components, four test files (one new guard spec), two leaf docs = 16 physical paths (2 added, 14 modified), below 18. All inside leaf. No global config/dependency, service, auth, preview, route or permission changes.


### RBG-S07L — Consolidated closure checkpoint
Baseline dfa07eaf452a9574db4b2ede9ab014bba666ee28; previous 11 checkpoint diffs verified within 18 paths. Current canonical Team create/detail controls target existing guarded routes via config.create/details; old aliases, redirects/facades and unverified login handoffs retained without new activation. Team query state now local, 300ms debounced, owner-keyed mount, resets page; no useTableSync, q/page URL rehydration or persistence (privacy precedence over Rule 41). Historical incoming URLs remain untouched. TeamFilters uses local role type, host stubs no longer advertise tableSync. DetailsBranches nullable/foreground and route loading/error semantic status/retry improved. No changes to service, authentication, existing guards, permissions or real account functionality. 18 components scanned, 27 executable source files exceeds target; no arbitrary lifecycle split. 154 isolated checks (132 prior rerun + 8 query + 14 redirects), 14 separate source checks, limited strict tsc passed; actual runtime and three new persisted query tests NOT_VERIFIED. 17 physical paths. See [consolidated integration guide](contracts/INTEGRATION_GUIDE.md) and [re-audit checklist](contracts/RE_AUDIT_CHECKLIST_RESULT.md) for rule ledger, 5-gate matrix, 14-gate freeze and 8 portability gates. 2/14 source-only passes, 0/8 fully qualified portability gates. S07L does not certify any production release or ZIP. All blockers remain open until actual evidence. Previous sections describe historical state; current checkpoint supersedes stale link/tableSync and theme observations.

## RBG-S21G — Legacy shared directory demo seed
`owner_staff_directory_mocks/fixtures/OwnerStaffDirectorySeedFixtures.ts` owns the original 4 `spg_staff` browser demo seed records as a fresh factory `createOwnerStaffDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original array creation position and retains the original storage write. Record expressions, IDs, relationships, assignments, roles/statuses, financial fields and timestamps remain exact wherever present. Existing directory data consumers, sample fixtures and legacy services remain separate and unchanged. Shared spg_owners and spg_users identity records remain in the host because the existing authentication, student, staff and owner-lifecycle services consume overlapping collections; no feature-exclusive identity ownership or new provisioning contract is asserted. No additional linked identities, field normalization, API/MSW integration or business behavior introduced. Source-only.

## RBG-S22F — Staff-specific service internals
- `owner_staff_directory_utilities/OwnerStaffDirectoryProfileOwnership.ts`: exact existing owner/user/profile relationship and deletion/role predicate, called by the unchanged scoped detail and list flows.
- `owner_staff_directory_utilities/OwnerStaffDirectoryCreateProfile.ts`: existing staff profile record expressions and internal permission normalization; uses a narrow Pick of the existing local presentation command contract and shared identity ID shape. The service still constructs the identity, validates inputs/owner/property/email, captures the timestamp, and inserts USERS, STAFF then AUDIT_LOGS in the original order. Password redaction, list ordering, null/error behavior and all public service exports remain in OwnerTeam. No new host API, alias, lifecycle operation or storage contract.
- S07 safeguards, host bridge and tests retained unchanged. Exact reverse source reconstruction of the service checked against baseline `a61b4e601dfea5641e35803c0936c2c8e3313a87`; no runtime verification or production/portability promotion.
