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
