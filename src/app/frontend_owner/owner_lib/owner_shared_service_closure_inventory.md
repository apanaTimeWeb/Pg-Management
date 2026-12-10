# RBG-S22T — Owner shared service cumulative structural reconciliation

Status: **BOUNDED INVENTORY COMPLETE / PUBLIC-PATH AND ARCHITECTURE CLOSURE NOT VERIFIED**.
Baseline: bc570d0979859b3c4beff179f25f5a5b7244eca7; tree b1d60d2e32633276897c59b7950a9e209a490f00; branch gpt_superadmin_review; previous batch S22S.
Scope: source structure only. No runtime, build, backend, security audit or CI verification. No new business contract. This is an inventory of existing exceptions, not a new role-wide business layer or a waiver of the rulebook.

## Evidence and limits

- Exact branch ref matched baseline. Recursive baseline tree: 3,494 entries, not truncated. Under src/app/frontend_owner/owner_lib there are **30 tracked .ts blobs**, not the previously stated 31: 16 public API files, four finance internals, three property internals, three owners internals, two auth helpers, one seed host and one initialization helper. Existing owner_mock_seed_features.md makes 31 tracked files total before this new inventory.
- All 30 source files read at the pinned commit, with returned blob SHA equal to tree entry. Direct literal import/export-from/require scan of these 30 sources: 147 local path occurrences (including repetitions), zero missing targets under the observed @/* -> ./src/* mapping in tsconfig.json and relative path normalization. OwnerPayroll has two relative requires (./OwnerFinance and ./OwnerProperties); both resolve. This is filename resolution, not TypeScript export/typechecking or a complete resolved transitive dependency graph. All directly imported canonical helper/fixture paths exist in this tree.
- Source reads included current Superadmin owner directory/detail data and detail action hooks, Manager attendance data/actions, finance/rooms hooks, managerEnquiries/managerOperations, Staff operations and Student operations. Only the inspected managerOperations file directly imports OwnerFinance among those eight selected other-role files; it calls financeApi.createExpense. Selected reads do not exclude other consumers. OwnerCreate property service directly imports the Superadmin plans adapter, and owners/OwnerCreate imports the Superadmin owner request adapter. OwnerPayroll calls Team and Finance/Properties, OwnerRooms calls Beds; OwnerDashboard calls Properties. OwnerTeam and seed call OwnerSession.
- Read pinned rulebook sections on self-containment, genuine application plumbing, feature ownership, role isolation, naming, no duplicate representation and no role-wide business buckets. The existing shared contracts and mixed hosts are retained exceptions pending complete consumer evidence; presence of several consumers alone does not establish global infrastructure. AGENTS.md requires installed Next docs before code changes; installed guides are not available through the connector. This batch changes documentation only.
- Re-read pinned auth, i18n, property-context, seed and relevant feature documentation; reviewed target-ancestor commit messages from S20A through S22S (see ledger). Prior exact-inverse checks are historical evidence, not freshly re-executed source reconstruction for every prior commit. Direct helper paths and current call sites rechecked; not every helper body, nested import, or consumer source was re-read. Complete checkout/archive or equivalent complete source index not available; connector per-call limits require bounded reads. No default-branch search used as proof of absence. No claim of exhaustive inbound consumers, full duplicate scan or full rulebook compliance.

## File-by-file classification

Paths relative to owner_lib. Primary classification: HOST = retained shared orchestration (may expose public contract); CONTRACT = existing public composition/type contract; MIXED = identity/administrative or multi-entity lifecycle; AUTH = authentication infrastructure; SEED = seed orchestration; CANDIDATE = meaningful potential remaining business-specific internal logic, conditional on source and ownership review. None authorizes deletion or public-path relocation.

| File | Primary | Actual boundary, canonical extraction and next disposition |
|---|---|---|
| owner_api/OwnerAttendance.ts | HOST | Attendance Records creates/finds daily staff record; UTC date, existing-record early return, owner-property list/filter and insertion retained; no new attendance workflow. |
| owner_api/OwnerAuth.ts | AUTH | Shared login/logout/currentUser/changePassword using USERS and CURRENT_SESSION; preserve optional-password comparison, filters, error/return semantics. S20D4 blocked pending full service reference inventory. |
| owner_api/OwnerBeds.ts | HOST | Beds Directory record and distinct room-sorted/property-unsorted list helpers; shared Bed/BedStatus contract, read/write/get/status retained. |
| owner_api/OwnerDashboard.ts | HOST | Dashboard Overview financial, operational, empty and projections helpers; property selection, collection scope, read order, final metrics assembly and public shape retained. |
| owner_api/OwnerEnquiries.ts | HOST | CRM Enquiries record helper, original storage insert and result; Enquiry contract retained. |
| owner_api/OwnerFinance.ts | CONTRACT | Existing public financeApi composition and re-export of OwnerTypes; stats, transactions and seed internals. Existing composition is not a newly introduced facade. |
| owner_api/OwnerOperations.ts | HOST | Complaints Tickets stored property predicate; original managerOperationsApi name, storage read and lack of deleted exclusion retained. |
| owner_api/OwnerPayroll.ts | HOST | Payroll Disbursements payment and monthly projection; Team lookup, payment insert then optional first-property expense posting; two relative requires retained. No merge with Accounting. |
| owner_api/OwnerPlans.ts | HOST | Subscription Plans catalogue projection; PLANS read; distinct from Superadmin adapter and from mixed owners upgrade. |
| owner_api/OwnerPricing.ts | HOST | Properties Directory rule filtering and transient record creation; create does not persist, delete is no-op; no invented storage. |
| owner_api/OwnerProperties.ts | CONTRACT | Existing propertiesApi composition and Property re-export; preserve original names, implementation references and consumers. |
| owner_api/OwnerReports.ts | HOST | Reports Business Intelligence distinct legacy occupancy, collection efficiency and open-complaint functions; property/storage reads and exact result retained. Do not conflate with UI analytics. |
| owner_api/OwnerRooms.ts | HOST | Rooms Directory record/list/comparator and delegated bed generation; room and bed writes, lowercase occupied deletion guard, soft deletes, audit and public types retained. |
| owner_api/OwnerStudents.ts | MIXED / CANDIDATE | Students Directory profile projection/record; shared user creation, identity join, bed allocation, notice and checkout status/localStorage order. Lifecycle ownership remains candidate for separately verified Students vs Checkin/Checkout reconciliation, not safe relocation yet. |
| owner_api/OwnerTeam.ts | MIXED | Staff Directory ownership predicate/profile constructor; preserve S07 active-owner validation, property ownership, role/password validation, redaction, identity and audit writes, scoped lookups and sort. |
| owner_api/owners.ts | CONTRACT | Existing seven-operation ownersApi composition; no new adapter. |
| owner_api/owner_finance/OwnerSeed.ts | SEED / CANDIDATE | Billing/Accounting demo record factories and monthly invoice helper; global-empty gate, property selection, active/on_notice students, monthly duplicate gate, referral 20% arithmetic, student update before invoice insert retained. Monthly billing/referral lifecycle may merit bounded preflight, no change now. |
| owner_api/owner_finance/OwnerStats.ts | HOST | Billing collection totals + Accounting expense total; property scope, reads, collection filters and public assembled return. |
| owner_api/owner_finance/OwnerTransactions.ts | MIXED / CANDIDATE | Billing cash record + Accounting expense record; invoice list, payment -> optional invoice paid -> student dues, electricity invoice -> student dues, expense insert. Cross-feature transaction order retained; ownership review before further extraction. |
| owner_api/owner_finance/OwnerTypes.ts | CONTRACT | Invoice, Payment, Expense shared public types (including electricity fields); do not duplicate DTOs or remove re-export. |
| owner_api/owner_properties/OwnerCreate.ts | MIXED | Properties Directory defaults/room generation/planned beds; owner identity resolution, active subscription/plan fallback, capacity checks, insert then generated rooms then audit. Superadmin plans API dependency retained, malformed audit retained. |
| owner_api/owner_properties/OwnerRead.ts | HOST | Directory owner filter; listAll/nondeleted, owner list and getById storage reads retained. |
| owner_api/owner_properties/OwnerTypes.ts | CONTRACT | Existing Property public shape and bedsPlanned compatibility field. |
| owner_api/owners/OwnerCreate.ts | MIXED | Superadmin provisioning: unique email, user, owner, user link, optional initial subscription, audit, linked request approval. Not equivalent to self-serve upgrade or sample Owner Profile. |
| owner_api/owners/OwnerRead.ts | MIXED | Administrative owner/user/subscription joins, simulated random listing and Owner360 nested mock projection. Current Superadmin previews independent; do not wire to them. |
| owner_api/owners/OwnerUpdate.ts | MIXED | Subscription Plans upgrade record helper; active expiry attempt, plan lookup, insert and audit retained, along with admin status/reset/note operations. Malformed db.OwnerUpdate references retained. |
| owner_auth/OwnerGuards.ts | AUTH | requireRole reads getSession; generic role equality. Existing legacy helper not proven unused. |
| owner_auth/OwnerSession.ts | AUTH | Browser session get/set/clear, tenant->student legacy mutation, parse catch; do not consolidate with separate role sessions without verified ownership/reference plan. |
| owner_mock_seed.ts | SEED | Cross-collection host; 17 canonical fixture factories, session setup, 12 shared identity records, original conditional session/collection writes and completion marker (see explicit write ledger below); exports preserved. Do not split shared identity arrays arbitrarily. |
| owner_seed/OwnerSeedInitialization.ts | SEED | Existing owner-property gate and stale-marker cleanup only; host window guard remains. |

## Cumulative extraction ledger

Pinned target ancestor commits establish the following sequence. Short SHAs identify actual commits; relevant feature docs hold detailed extraction and prior verification evidence. Current host calls correspond to listed ownership. S22D is not a standalone commit in the inspected contiguous sequence (S22C immediately precedes S22E); no invented S22D execution.

| Batch / commit | Canonical ownership and retained dependency |
|---|---|
| S20A 61eea0f | Owner Login leaf UI/hook/types/defaults/routes; shared OwnerAuth/Session retained. |
| S20B 5b59b0e | First Login leaf; unchanged shared password/session calls. |
| S20C a404dec | Forced password modal under shared owner_auth; distinct frontend_login LoginAuth/LoginSession calls. |
| S20D1 8ab4099 | OwnerAuthRequireOwner and useOwnerAuthGuard; legacy OwnerRequireOwner adapter retained. |
| S20D2 1514ff1 | Prior 333 targeted path scans, minimum 33 session and six service references incl. tests/type stubs; seed absolute import normalization. |
| S20D3 fb33cb7 | Documentation-only blocked preflight, six service refs and 36 selected paths re-read at prior baseline. OwnerAuth current SHA 83782e1f0d8aa901215851fd4538b70463bad79b matches recorded baseline. |
| S21A b19e090 | Private Hindi/English dictionaries; existing OwnerI18n.tsx provider identity retained. |
| S21B 79e77f8 | Property context internal hook/state/type; public OwnerPropertyContext.tsx retained with existing seed/properties/session dependencies. |
| S21C be26c08 | Inventory, Subscription Plans, Security Deposits, AMC Contracts, Preventive Maintenance fixture factories. |
| S21D ab56a0a | Complaints, CRM Enquiries, Notices, Attendance fixtures. |
| S21E cb2e072 | Billing Rent invoices/payments and Accounting expenses fixtures. |
| S21F 22d4045 | Properties, Rooms, Beds Directory fixtures. |
| S21G f4a3ffa | Students and Staff Directory profiles; shared owner/user identities retained. |
| S21H 9ea6ecf | prepareOwnerSeed; 17 feature factories/104 records per prior reconstruction, session and identity retained. |
| S22A d3d2e17 | Dashboard Overview financial metrics/projections; host reads and public result. |
| S22B e06ee45 | Properties Directory planned beds + bulk room generation; host subscription checks and audit. |
| S22C 8da8946 | Rooms Directory comparator + delegated bed generation; host reads/writes/deletion. |
| S22E a61b4e6 | Students Directory profile projection/construction, shared identity and bed lifecycle retained. |
| S22F 3921dbd | Staff Directory ownership/profile construction; S07 checks, credentials, redaction, write order unchanged. |
| S22G c8ff697 | Payroll Disbursements salary payment constructor/monthly projection; Team and expense orchestration. |
| S22H bb008d2 | Attendance Records staff record/find helper; UTC date and storage. |
| S22I c66fe77 | CRM Enquiries creation helper; public Enquiry contract. |
| S22J d300fb2 | Complaints Tickets stored property predicate; distinct from oversight/log/dashboard. |
| S22K 68aae3c | Dashboard Overview operational/empty/financial-summary helpers; S22A reused. |
| S22L f01414f | Reports BI legacy occupancy, collection efficiency, open complaints; separate from UI. |
| S22M1 a7faa96 | Billing Rent totals/payment constructor; Accounting Transactions expense total/constructor. |
| S22M2 78a387d | Finance-specific demo fixtures and monthly invoice constructor in Billing/Accounting. |
| S22N ceca5bd | Properties Directory record and owner-list predicate; S22B retained. |
| S22O a13532a | Rooms Directory record/list and existing S22C comparator; no duplicate comparator. |
| S22P 5403d98 | Beds Directory record and distinct sorted/unsorted list helpers. |
| S22Q 842896a | Subscription Plans catalogue projection; distinct Superadmin plans adapter. |
| S22R ca3b5e4 | Properties Directory pricing predicate/transient record; deletion no-op. |
| S22S bc570d0 | Subscription Plans upgrade subscription record; mixed provisioning/administration host retained. |

S21 host write ledger (conditional session bootstrap, then exact collection order): spg_current_session, spg_properties, spg_rooms, spg_beds, spg_owners, spg_users, spg_students, spg_staff, spg_invoices, spg_payments, spg_expenses, spg_complaints, spg_enquiries, spg_notices, spg_staff_attendance, spg_inventory, spg_subscriptions, spg_deposits, spg_amc_contracts, spg_preventive_schedule, then spg_owner_demo_seeded_v4 marker. Shared session/identity records and prepareOwnerSeed guard retain existing behavior. The 17 feature factories are directly imported from the corresponding leaf mocks/fixtures paths. No credential, identifier, relationship or write order change.

## Residual defects, overlap and unresolved evidence

- OwnerUpdate has three existing db.OwnerUpdate call sites (upgrade, status, reset); inspected db exports update, not OwnerUpdate. OwnerCreate property audit expression contains newPro(p as any).name, not the newProp binding. Preserve both; no repair in structural scope.
- Existing status/shape differences are not equivalent code: room deletion tests occupied, student checkout writes Vacant; BedStatus contract is lowercase and uses available rather than Vacant. S22B bulk initialization differs from S22C single room creation. Do not normalize or merge. Pricing create is transient and delete no-op; students seedMocksIfEmpty is no-op, getById documents empty. Reports/dashboard/finance have differing filters/status comparisons and data scopes; do not deduplicate by name. Finance demo gate is global expenses length, monthly seed applies referral discount and student due mutation before invoice insert; retain original semantics.
- Current Superadmin owners directory reads MOCK_OWNERS; detail uses exact fixture ID and empty nested lists/zero counts; actions explicitly unavailable without contract. These are not interchangeable with owners/OwnerRead simulated random metrics, Owner360 mock nested records or OwnerUpdate mutation paths. Owner provision initial subscription uses caller limits and yearly/monthly branch; self-serve upgrade uses stored plan fields and monthly expression. Distinct workflows, not proven duplicate implementation.
- Shared identity, local browser demo/session behaviors and legacy TS suppression remain existing debt; no security assessment or behavior modification. S07 scoped Team behavior retained. No confirmed duplicate of a previously extracted helper in the inspected host call sites; complete semantic duplicate search across branch and independent UI samples NOT VERIFIED.
- Direct literal outbound targets from all owner_lib files exist. Inbound consumers (including relative, absolute, dynamic imports, mock strings, typeof import, barrel chains and tests), transitive helper dependencies and export symbol/type compatibility are not exhaustively closed. Prior S20D2/3 minimum counts are historical, not current exhaustive counts. With 33 known session referencing paths, atomic move would need at least 35 physical paths before docs; OwnerAuth known minimum 10 incl. docs, not proof it fits. Legacy adapters, auth/session sources and public contracts remain in place. No alias or re-export facade introduced.

## Remaining bounded plan (preflight before edits; <=18 physical paths per commit)

1. **RBG-S22U — Students lifecycle ownership preflight**: inspect current Students Directory, Checkin/Checkout Records, Beds/Rooms and any Manager/student consumer contracts and seed status shapes; map notice/checkout versus onboarding lifecycle. Extract only independently safe existing internal logic if ownership, ordering, exact inverse reconstruction and full changed-tree evidence support it; otherwise documentation-only. Preserve identity, localStorage sequence and differing status literals.
2. **RBG-S22V — Finance lifecycle and cross-role orchestration preflight**: reconcile invoice list, electricity and cash/student dues, referral/monthly seed and Payroll expense posting against Billing/Accounting ownership and Manager consumers. Separate batches if needed; no new payment or referral workflows, no forced extraction of trivial getters or shared storage transactions.
3. **RBG-S22W — Retained property/room/bed and administration boundaries**: verify exact current canonical helper bodies and consumers, overlapping stored/default/sample shapes, property capacity/plan checks, mixed owner provisioning and Superadmin dependencies. No reconnection to independent previews; keep malformed expressions. Only meaningful safe internal separation; no public moves.
4. **RBG-S20D4 — Full pinned-reference index and atomic OwnerAuth preflight**: requires complete tracked source archive/index or equivalent exact-revision scan, resolve all consumers incl. test/mock/type/config/dynamic and relative paths, count source addition/deletion and every modification plus docs. Move only if <=18 and no alias/duplicate. OwnerSession/OwnerGuards/legacy guard adapter separate after proven consumer closure; if atomic impact exceeds ceiling, retain and document blocker, do not evade ceiling.
5. **RBG-S22X — final source-only cumulative follow-up** after above evidence: recheck all retained contracts, transitive imports, exact helper/source preservation, duplicates and documentation; classify unresolved dependencies explicitly. Public provider and seed-path relocation independently gated by full consumers. Full architecture compliance cannot be declared from a source-only inventory.

## Batch change and verification policy

One added documentation path; no executable/config/test changes, deletions, moves or public-contract changes. All prior S07/S20/S21/S22 source blobs and file modes must match baseline in full candidate Git tree comparison before publishing. Verify new doc blob readback, parent, and remote branch ref; use non-forced expected-baseline ref update. This scope deliberately does not repair known defects or claim production readiness.

## RBG-S22U — Students lifecycle preflight disposition

Baseline `11db0c5bd050d0ffa938c91aa1c87b87aa229629`; documentation-only. Current exact OwnerStudents blob d3b2b1e4e7d8c53bdb9eba4d791f807389d55e8c retained. Students Directory actual notice/checkout calls and ManagerApi.students -> ManagerStudentDetailMain checkout reference verified; independent Checkin/Checkout Records sample state is not an operational owner. StudentStudents and managerCheckinApi implement distinct status/identity/storage behavior, so no merge or new contract. Keep shared lifecycle orchestration in existing service: status-only notice; profile write before unconditional bed read, exact Vacant/null on checkout. No isolated feature-exclusive extraction justified. Confirmed pre-existing ManagerAddStudentModal calls missing OwnerStudents.onboardStudent and ManagerApi imports missing owner_lib/owner_api/OwnerFood; manager confirmation claims access revocation not performed by OwnerStudents.checkout. Record, do not repair or reconnect. See Students Directory and Checkin/Checkout Records feature documentation. S22V Finance lifecycle and cross-role orchestration is next; S22W, S20D4, S22X remain gated. No executable changes, no exhaustive inbound closure or full compliance claim.

## RBG-S22V — Finance lifecycle disposition

Baseline `ac57e90034df3873cf9e2c47b8cd9e62b1e787ec`. S22M1/M2 and S22G helpers re-read. Extract only original monthly rent base and referral eligibility/20% rounded calculation into canonical Billing Rent utility OwnerBillingRentCalculateMonthlyInvoiceAmount; reward decrement, student dues patches, clock, invoice insertion and count remain in OwnerSeed. All public service paths, mixed cash/electricity/expense orchestration, invoice filtering and stats, demo gate, payroll insertion then first-property expense and relative requires retained. Verified Manager finance and students consumers, Owner Finance and details, Manager maintenance expense, distinct StudentOperations payment and demo invoice path. Referral producer is Manager enquiry booked/converted transition with userId join; Student dashboard dynamically calls missing StudentAuth.managerEnquiries member (existing unresolved contract); Owner 5% PG-score flag independent. Existing status casing, IDs, month shapes, repeated electricity due accumulation, S22U unresolved ManagerApi imports and onboarding method retained. See Billing/Accounting/Payroll feature documentation. One new utility, one modified service, four modified docs (6 physical paths). Exact inverse source reconstruction and complete candidate tree comparison required; source-only, no runtime/build/backend/security/CI or exhaustive inbound closure. Next S22W retained mixed property/room/bed/administration boundaries; S20D4 and S22X still gated.

## RBG-S22W — Retained property, room, bed and administration disposition

Baseline `37796ee3b212a4db51ed6700e2e197de016669c1`. Exact 12 service sources (OwnerProperties, property Create/Read/Types, OwnerRooms/Beds/Plans/Pricing, owners and its Create/Read/Update), corresponding 15 canonical helper bodies, seed fixtures, Owner/Manager consumers and distinct Superadmin adapters/previews re-read. Extract only cohesive existing property provisioning plan match/fallback and property/bed limit policy into OwnerPropertiesDirectoryCapacityPolicy. Storage/read order unchanged: owner resolution, owner properties, subscriptions, plan adapter, property-limit check, room/bed reads and counts, planned-bed calculation, bed-limit check, property insert, room generation, malformed audit. Existing public contracts and all other services unchanged. Distinct generated/seed/sample shapes and statuses, exact plan lookup differences and administrative lifecycle preserved. Property detail delete only soft-deletes property despite confirmation; existing defect documented. Existing newPro and db.OwnerUpdate expressions, Manager and Student referral blockers retained. Superadmin owner previews and Owner Profile sample not reconnected. See Properties/Rooms/Beds/Subscription feature docs. 7 physical paths (one utility, one service modification, five documentation modifications). Exact inverse and complete tree verification required; source-only, exhaustive inbound and full architecture closure NOT_VERIFIED. Next S20D4 full pinned reference index and atomic OwnerAuth preflight; S22X final cumulative follow-up remains gated.

## RBG-S20D4 — Authentication reference closure disposition (BLOCKED)
Baseline `f5f2d9dba2abcdde17fb99c0fdd88d4c379ded1d`, tree `aa725056d416434f0011441d5e805ca37f2c4e5e`. Current tree 3,497 entries, 2,461 non-directory, 1,971 JS/TS-family (802 Owner). Exact zipball request rejected by connector; no complete checkout or exhaustive index obtained. Re-read S20D1/D2/D3 documentation, exact OwnerAuth/OwnerSession/OwnerGuards, canonical guard/hook, legacy adapter, layout, shared LoginAuth/LoginSession/LoginGuards and forced-password/login/first-login consumers. All 30 owner_lib TS sources and 33 current distinct session reference paths re-read; six also OwnerAuth. Path/line/blob index in owner_auth_features.md. PropertyContext consumer now canonical state hook instead of provider; no count increase. 90 current source paths added/changed relative to S20D3 tree, all Owner; not all content scanned. OwnerAuth minimum 10 paths incl two auth docs (11 with this inventory); full impact unknown. Session minimum 35 before docs exceeds 18; guards/adapter inbound closure unknown. All live services/adapters retained, no new source/facade/alias or security/behavior change. Existing overlapping shared login implementations and previous unresolved Manager/Student/property/owner defects retained. Three documentation modifications only; full source coverage and architecture closure NOT_VERIFIED. S22X next cumulative source-only follow-up, explicitly retain outstanding archive/consumer prerequisite and session ceiling blocker.

## RBG-S22X — Final cumulative source-only reconciliation checkpoint

Status: **BOUNDED SHARED-SERVICE RECONCILIATION COMPLETE; PUBLIC-PATH, AUTHENTICATION, ROUTE AND FULL ARCHITECTURE CLOSURE NOT VERIFIED**.
Baseline `3cfb29f9c5c5f20a329e1af97ab9ddd732c140c1`, tree `4595fa5108a0a6facb1a18fc5d397ed488628d83`, gpt_superadmin_review. This section supersedes prior forward-looking batch status, not historical evidence. The preceding S20/S21/S22 ledger and linked feature docs retain individual exact-inverse evidence. S22D is not a standalone historical batch; no invented completion.

### Verification scope and decision
- Current remote baseline verified; tree 3,497 entries, 2,461 non-directory, nontruncated. Re-read all 30 owner_lib TS blobs (26 API paths incl. ten mixed internals, two auth helpers, seed host and initialization). Returned SHA matched tree on each. Literal local specifier scan of import/from, import(...) and require(...) found 149 occurrences, all existing paths under observed @/* -> src or relative normalization, including two OwnerPayroll requires. This is not compiler resolution or proof of exported symbol compatibility.
- Compared complete S21H tree `974d799941eb4972fb07247c1ec30a0ee1baff50` (commit `9ea6ecf2bf03eb468803066bf230394769d0fae5`) with current: 48 current leaf TS files added/changed outside owner_lib, all fetched at pinned ref, SHA checked and literal local dependencies scanned. These include utilities, API helpers, internal types and Finance demo fixtures, not 48 public services. All observed local targets exist. Followed helper dependency layer through extracted types and comparator; existing Dashboard metrics type, Staff leaf type, src/lib/types barrel -> models -> storage BaseEntity, storage db and ID utility inspected. External package graph, every downstream feature/UI/config/test graph, computed references and symbol/type compatibility NOT_VERIFIED.
- All 17 S21H feature seed fixture blobs are identical by SHA/path to S21H. 104 records and pre-extraction reconstruction verified historically in S21H, not rerun here. Current host retains 17 factory calls, shared 12 identity records, conditional session write, original collection sequence recorded above, marker and public exports. Finance-specific S22M2 fixtures separately inventoried among the 48.
- Compared S22T preflight tree `b1d60d2e32633276897c59b7950a9e209a490f00` to current Owner TS files: only four current paths added/changed (OwnerSeed, property OwnerCreate, S22V amount helper and S22W capacity policy); other current Owner TS blobs unchanged. S22U and S20D4 documentation-only. Read current auth, seed, i18n, property-context, navigation and 15 relevant feature docs. Existing S07 Staff ownership, redaction and validation evidence remains in Staff Directory feature doc and S22F. S20D1–D4, S21A–H, S22A/B/C/E–L/M1/M2/N–W ledger retained.
- No further meaningful isolated feature-specific extraction identified in inspected remaining bodies: trivial getters/status patches, shared identity/admin and multi-entity reads/writes not forced into new helpers. Prior exact-inverse checks historical; current unchanged blobs verified. No new code, aliases, re-exports, facades, duplicate implementations or contracts. Rulebook and AGENTS read in relevant scope; installed Next guides unavailable. Documentation-only; no runtime/build/backend/security/CI.

### Current 30 retained sources
Paths relative to frontend_owner. SHA is pinned blob, not a proposed replacement.

| Source | Blob SHA | Retained boundary |
|---|---|---|
| `owner_lib/owner_api/OwnerAttendance.ts` | `377422ccc5fad4c66c09f3835e0b42d395a6304b` | Attendance record construction/lookup; host reads/insertion |
| `owner_lib/owner_api/OwnerAuth.ts` | `83782e1f0d8aa901215851fd4538b70463bad79b` | Auth; exhaustive consumer prerequisite |
| `owner_lib/owner_api/OwnerBeds.ts` | `ba612bd17ce7415fb129d5c7802d1a33ea4b5a20` | Bed listing/constructor; public CRUD subset |
| `owner_lib/owner_api/OwnerDashboard.ts` | `8a972b79867a8d6d1b22837f0288fbf4c4db89ad` | Dashboard metrics; storage orchestration/public type |
| `owner_lib/owner_api/OwnerEnquiries.ts` | `f8ede63cce458e5265138188e1905eb5305bd832` | CRM record construction; public insertion |
| `owner_lib/owner_api/OwnerFinance.ts` | `736971c369cfdc7aa600f7afd09a96b515d4032a` | Existing finance composition/type re-export |
| `owner_lib/owner_api/OwnerOperations.ts` | `8a44a974be424aecd5d2ecdcf58c7d3a3a8dcd1b` | Complaints property predicate; existing managerOperationsApi |
| `owner_lib/owner_api/OwnerPayroll.ts` | `db4accbf3c68622870840c4c4e4f42ab46db880f` | Payroll projection/payment; Team and Accounting orchestration |
| `owner_lib/owner_api/OwnerPlans.ts` | `e2aee7c6e6eadc541d20fa985ba395ef78868bdf` | Owner catalogue projection; stored plan read |
| `owner_lib/owner_api/OwnerPricing.ts` | `80c07042a08475af064287ec06226af538265185` | Transient pricing and property predicate; no-op delete |
| `owner_lib/owner_api/OwnerProperties.ts` | `fbc1a915779ba11c195adebff1a6f127f788f54a` | Existing property composition/type re-export |
| `owner_lib/owner_api/OwnerReports.ts` | `0c6d8bb85c1078296fce4da1b736f5f189fe236a` | Distinct legacy report metrics; storage orchestration |
| `owner_lib/owner_api/OwnerRooms.ts` | `c64bdda87e5bb309cf08cbadb7d0095bf22090bb` | Room list/record/generation; bed deletion and audit |
| `owner_lib/owner_api/OwnerStudents.ts` | `d3b2b1e4e7d8c53bdb9eba4d791f807389d55e8c` | Student profile projection/record; identity/notice/checkout orchestration |
| `owner_lib/owner_api/OwnerTeam.ts` | `a158674cd4097f7dcdde5b0ec781b78993222ccd` | Staff profile ownership/construction; S07 checks and identity/audit |
| `owner_lib/owner_api/owner_finance/OwnerSeed.ts` | `354fb39049e0636f1571c453a11c381c901b72e3` | Demo fixture gates/monthly invoicing; S22V amount policy |
| `owner_lib/owner_api/owner_finance/OwnerStats.ts` | `a5319040395b7565dbb12f356fc2d8d732e439b4` | Finance totals and expense aggregation; scoped reads |
| `owner_lib/owner_api/owner_finance/OwnerTransactions.ts` | `ab74fd321b444e4c59d3a58eae80e5313002bead` | Payment/expense records; cash/electricity/dues writes |
| `owner_lib/owner_api/owner_finance/OwnerTypes.ts` | `fa075695dcfef0754a4c60f1dbd6e400557fe3a8` | Existing Invoice, Payment, Expense type exports |
| `owner_lib/owner_api/owner_properties/OwnerCreate.ts` | `772320166e6f2e2f46b5012330ef17c1e7a80ba3` | S22W capacity policy; shared provisioning/storage/audit |
| `owner_lib/owner_api/owner_properties/OwnerRead.ts` | `73a426eeead54d9b960d6fa043e05f5df69733e1` | Owner filter helper; existing reads |
| `owner_lib/owner_api/owner_properties/OwnerTypes.ts` | `269f54d61969a1af8069d04fc9bbf7f3883712eb` | Existing Property type |
| `owner_lib/owner_api/owners.ts` | `c5a2e8fe23c138d9ea460d41f1d1d879aa56dfd9` | Existing seven-method composition |
| `owner_lib/owner_api/owners/OwnerCreate.ts` | `8ddd3dc9c4ce840344bcd624939c02890858f0e6` | Mixed administrative provisioning and request approval |
| `owner_lib/owner_api/owners/OwnerRead.ts` | `60bcc6ba1c9b2f1defc2ad48f7d1891b738364cd` | Owner/user/subscription joins and simulated projections |
| `owner_lib/owner_api/owners/OwnerUpdate.ts` | `ca35d2bc904e1c36e0f2ea64410512c059236e2a` | Upgrade record helper; mixed admin operations |
| `owner_lib/owner_auth/OwnerGuards.ts` | `f7ea9b8f07f2f87ce5e4ee3d0663ab7cc4efc475` | requireRole; independent inbound closure |
| `owner_lib/owner_auth/OwnerSession.ts` | `f14cd7c1e85d169a3cfc2640425a13a656dd16b5` | Session; minimum 35 physical paths before docs |
| `owner_lib/owner_mock_seed.ts` | `75a36272e3f804a4217e242216d66c69430237ee` | 17 fixture factories, shared identity/session and writes |
| `owner_lib/owner_seed/OwnerSeedInitialization.ts` | `3ccd1a73feb6990a74ebd0348c7d432d051eb449` | Existing seed guard/marker cleanup |

### Canonical extraction ledger (S22A through S22W)
48 current leaf TS paths added/changed since S21H; includes internal helper input types and Finance demo fixtures. Actual ownership is the leaf containing each file. Direct host calls and extracted layer's literal local targets present; no exhaustive inbound, duplicate or standalone portability claim.

| Canonical leaf source | Current blob SHA | Comparison |
|---|---|---|
| `owner_accounting/accounting_transactions/owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsFinanceDemoExpenses.ts` | `c8ecae88eed9f5620952787b0a15e8d65cc9dc46` | Identical to S22T preflight baseline |
| `owner_accounting/accounting_transactions/owner_accounting_transactions_utilities/OwnerAccountingTransactionsCreateExpense.ts` | `65ee267a17cbfc92ccf2f62e3d478297d9e34236` | Identical to S22T preflight baseline |
| `owner_accounting/accounting_transactions/owner_accounting_transactions_utilities/OwnerAccountingTransactionsExpenseTotal.ts` | `26b5fa1cbb714bc0a8432be36dc27aaa25257339` | Identical to S22T preflight baseline |
| `owner_attendance/attendance_records/owner_attendance_records_types/OwnerAttendanceRecordsStaffLookupInput.ts` | `d045449bfc268841b20ab495e0074298784cd68a` | Identical to S22T preflight baseline |
| `owner_attendance/attendance_records/owner_attendance_records_utilities/OwnerAttendanceRecordsCreateStaffRecord.ts` | `842832994486f4cefdadc7d4d594aeeb029269cc` | Identical to S22T preflight baseline |
| `owner_attendance/attendance_records/owner_attendance_records_utilities/OwnerAttendanceRecordsFindStaffRecord.ts` | `2ec2e1d120711f5422301172283a79ee6f987683` | Identical to S22T preflight baseline |
| `owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryCreateRecord.ts` | `79bbdb1b7e51971705652830217ebfe0332ea0bf` | Identical to S22T preflight baseline |
| `owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryListByProperty.ts` | `e17775d4cf3bdc770ef7c05529cecf34afa1a663` | Identical to S22T preflight baseline |
| `owner_beds/beds_directory/owner_beds_directory_utilities/OwnerBedsDirectoryListByRoom.ts` | `7679bf28ddc47504eebca8be50383e0cf317b368` | Identical to S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentFinanceDemoInvoice.ts` | `6d9b4b3a8ac5c0791f5fd5e096697fda34e49266` | Identical to S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentFinanceDemoPayment.ts` | `b037a06f8543684aa6358f649133a235775c9c0a` | Identical to S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCalculateMonthlyInvoiceAmount.ts` | `832f09a944d10e32cc159f4d09910eff6bc4ae7d` | Added since S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCollectionTotals.ts` | `290582b9db5872dd361279a37a742d4212098a4f` | Identical to S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCreateCashPayment.ts` | `0e09af9794ea61ed26f874450861b32bed92dce5` | Identical to S22T preflight baseline |
| `owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCreateMonthlyInvoice.ts` | `30bd1ba50d385c4d68b1fc9e12b5c0610c9fe945` | Identical to S22T preflight baseline |
| `owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsFilterStoredByProperty.ts` | `c2c04120166c5f58d6e64b0232a4e125aa80bd35` | Identical to S22T preflight baseline |
| `owner_crm/crm_enquiries/owner_crm_enquiries_utilities/OwnerCrmEnquiriesCreateRecord.ts` | `4c3c8e13a341c131874e0ce4841c8dfc5cfed76e` | Identical to S22T preflight baseline |
| `owner_dashboard/dashboard_overview/owner_dashboard_overview_types/OwnerDashboardOverviewAggregationTypes.ts` | `77179c8c8fa622a160b7550e185bb2cd7d99518a` | Identical to S22T preflight baseline |
| `owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewEmptyMetrics.ts` | `ead7eba0e74c954515a3c5e5d57f2d616ad99cd3` | Identical to S22T preflight baseline |
| `owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewFinancialMetrics.ts` | `bec56675cfd571cd7884a1e480194024e4adb2e9` | Identical to S22T preflight baseline |
| `owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewOperationalMetrics.ts` | `2839fcfdc059b482a5c3baa297c3c8c0b60186ca` | Identical to S22T preflight baseline |
| `owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewProjections.ts` | `431f5ffbc6539151b5b04ed57e0237022b523ed3` | Identical to S22T preflight baseline |
| `owner_payroll/payroll_disbursements/owner_payroll_disbursements_types/OwnerPayrollDisbursementsProjectionInputs.ts` | `0cb61a03ebb733e7cc33585d06541f150c55098c` | Identical to S22T preflight baseline |
| `owner_payroll/payroll_disbursements/owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsCreatePayment.ts` | `4a5d8c412a03ecc2e789a148bb23ff02c37085c5` | Identical to S22T preflight baseline |
| `owner_payroll/payroll_disbursements/owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsMonthlyProjection.ts` | `b5c0348bde7cf534f87e83bd030218722d8a0dc0` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_api/OwnerPropertiesDirectoryGenerateRooms.ts` | `bfe0cdc263a48044ee3ab061790bb8f38f991892` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_types/OwnerPropertiesDirectoryInitializationTypes.ts` | `2ee6cdf34645b0bf68ae654f9d7e495ed694485f` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryCapacityPolicy.ts` | `f696beb490827a2d9e3447e3228b1017e2e500b8` | Added since S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryCreateRecord.ts` | `453ffba74d095891a5eb4b276ff4d9063b2c38f1` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryCreateTransientPricingRule.ts` | `8c37f750065e73795caa8aa9e632ed7c86d41f16` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryFilterByOwner.ts` | `0dc14a82f5ecca56c85985a865fa6531ac81cd5a` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryFilterPricingRules.ts` | `f9717661daa7829d1963273062f4f2298b4f1c93` | Identical to S22T preflight baseline |
| `owner_properties/properties_directory/owner_properties_directory_utilities/OwnerPropertiesDirectoryPlannedBeds.ts` | `40c3ddcca9ef711bfdaf6b7d966eddaae29f98c0` | Identical to S22T preflight baseline |
| `owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyCollectionEfficiency.ts` | `5c8647a6699ac677a83e738932a5698d4e04e05b` | Identical to S22T preflight baseline |
| `owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyOccupancy.ts` | `fca56ed53f59dd6ccbd0ec0a54a6173a020ebac0` | Identical to S22T preflight baseline |
| `owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyOpenComplaints.ts` | `4aa2b18c00923d65f22dccfcf7d76802f5c5676f` | Identical to S22T preflight baseline |
| `owner_rooms/rooms_directory/owner_rooms_directory_api/OwnerRoomsDirectoryGenerateBeds.ts` | `bf8aa992eb6958403e47e6162b794fb98eb60d37` | Identical to S22T preflight baseline |
| `owner_rooms/rooms_directory/owner_rooms_directory_types/OwnerRoomsDirectoryInitializationTypes.ts` | `a201335e91b52160d3cb7cf752a19484c827d18d` | Identical to S22T preflight baseline |
| `owner_rooms/rooms_directory/owner_rooms_directory_utilities/OwnerRoomsDirectoryCreateRecord.ts` | `c7cd5ba2cab1d8f33b199965f3858f6063dfc119` | Identical to S22T preflight baseline |
| `owner_rooms/rooms_directory/owner_rooms_directory_utilities/OwnerRoomsDirectoryListByProperty.ts` | `472bdec38f661e5b55a46420b2babee66967bda7` | Identical to S22T preflight baseline |
| `owner_rooms/rooms_directory/owner_rooms_directory_utilities/OwnerRoomsDirectorySort.ts` | `eb5539e7f80d4858f9de9cb9f334bf2bb61495bc` | Identical to S22T preflight baseline |
| `owner_staff/staff_directory/owner_staff_directory_utilities/OwnerStaffDirectoryCreateProfile.ts` | `232fa9652393980ca66e49fc2791f8b389a2bd71` | Identical to S22T preflight baseline |
| `owner_staff/staff_directory/owner_staff_directory_utilities/OwnerStaffDirectoryProfileOwnership.ts` | `b3f1ee07b265700a0715158322a40afaaa61ba3f` | Identical to S22T preflight baseline |
| `owner_students/students_directory/owner_students_directory_types/OwnerStudentsDirectoryProfileInputs.ts` | `e206e32561a341a5cb9df174a32a691cf35a8313` | Identical to S22T preflight baseline |
| `owner_students/students_directory/owner_students_directory_utilities/OwnerStudentsDirectoryCreateProfile.ts` | `0c3fe121bc3c617519fdb4fb1c35293d6e11bc41` | Identical to S22T preflight baseline |
| `owner_students/students_directory/owner_students_directory_utilities/OwnerStudentsDirectoryProfileProjection.ts` | `2a9ea7daffba531bae77b376e5df6a5741aa147d` | Identical to S22T preflight baseline |
| `owner_subscription/subscription_plans/owner_subscription_plans_utilities/OwnerSubscriptionPlansCatalogueProjection.ts` | `90b904a3a61c1621fbd7bfb41d72129d91d456e6` | Identical to S22T preflight baseline |
| `owner_subscription/subscription_plans/owner_subscription_plans_utilities/OwnerSubscriptionPlansCreateUpgradeRecord.ts` | `36721b8b50d6f69b500f7830e1602eb56f227f26` | Identical to S22T preflight baseline |

### S21 fixture preservation ledger
All 17 exact S21H blob identities retained; shared identity array remains in seed host.

| Canonical fixture source | Unchanged blob SHA |
|---|---|
| `owner_accounting/accounting_transactions/owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsExpensesSeedFixtures.ts` | `de0151c2fa55796f270b8d30a6b4390d51d06f59` |
| `owner_attendance/attendance_records/owner_attendance_records_mocks/fixtures/OwnerAttendanceRecordsSeedFixtures.ts` | `c5bbe862d2028d1a6bac15d507844345ee7623e0` |
| `owner_beds/beds_directory/owner_beds_directory_mocks/fixtures/OwnerBedsDirectorySeedFixtures.ts` | `549497943675b37d9cc80c42ee22c2ab8c152301` |
| `owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentInvoicesSeedFixtures.ts` | `d43f4b2622dffdc4ee5cd020cd91757c00b4da63` |
| `owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentPaymentsSeedFixtures.ts` | `960d2623f5b9df9985c1ad5dd437682c825199d3` |
| `owner_complaints/complaints_tickets/owner_complaints_tickets_mocks/fixtures/OwnerComplaintsTicketsSeedFixtures.ts` | `657eaf06c2978ff9113b9cb9b5658890e305bec5` |
| `owner_crm/crm_enquiries/owner_crm_enquiries_mocks/fixtures/OwnerCrmEnquiriesSeedFixtures.ts` | `b94699810ff17b5763dc453a00db1108cdaca525` |
| `owner_inventory/inventory_items/owner_inventory_items_mocks/fixtures/OwnerInventoryItemsSeedFixtures.ts` | `519376350e2f9ba780c6d5100bce36f49afc5190` |
| `owner_maintenance/maintenance_contracts/owner_maintenance_contracts_mocks/fixtures/OwnerMaintenanceContractsSeedFixtures.ts` | `dd9cfe9c88a2b3a9cbf40c41de63c706fef30540` |
| `owner_maintenance/maintenance_preventive/owner_maintenance_preventive_mocks/fixtures/OwnerMaintenancePreventiveSeedFixtures.ts` | `e5c66deacec2d01db20094cd4183125369496390` |
| `owner_notices/notices_announcements/owner_notices_announcements_mocks/fixtures/OwnerNoticesAnnouncementsSeedFixtures.ts` | `07dc78544f2616e3cfff90d10263c6ab35fa0c0e` |
| `owner_properties/properties_directory/owner_properties_directory_mocks/fixtures/OwnerPropertiesDirectorySeedFixtures.ts` | `b9d7fed22b5847910d685cdde7201960ce5574ac` |
| `owner_rooms/rooms_directory/owner_rooms_directory_mocks/fixtures/OwnerRoomsDirectorySeedFixtures.ts` | `6676135fbcba1f6f75a3be850fc7901b53af3c34` |
| `owner_security_deposit/security_deposit_records/owner_security_deposit_records_mocks/fixtures/OwnerSecurityDepositRecordsSeedFixtures.ts` | `6f0eaec85d4b97b0954aa12bdffc2aa601da3fe7` |
| `owner_staff/staff_directory/owner_staff_directory_mocks/fixtures/OwnerStaffDirectorySeedFixtures.ts` | `0577d4c1c1887fe67299672a0e1f976793b68d3a` |
| `owner_students/students_directory/owner_students_directory_mocks/fixtures/OwnerStudentsDirectorySeedFixtures.ts` | `a7e43a06801dd03b54ea4be35af0a4a7d429a13d` |
| `owner_subscription/subscription_plans/owner_subscription_plans_mocks/fixtures/OwnerSubscriptionPlansSeedFixtures.ts` | `fa97af99dc5942ee2823e85fa403a58837c80bc2` |

### Retained infrastructure, public contracts and overlap
- S19C host and S20D1 role layout still compose canonical guard -> OwnerI18nProvider -> OwnerPropertyProvider -> OwnerNavigationHost -> children (layout 886c5268630041a22c5e3ccd007fb41af33e4349). Host 4d81e9d725c23aba540102d4dac45fde3bac50aa uses session get/clear, public property/i18n hooks, shared logout modal and canonical forced-password modal. No provider or navigation change; original complaint query handling and generic pathname matching remain distinct.
- S21A OwnerI18n.tsx 5e0cd67c737a337eb7e237659afd076dcb5c02db actual provider retains context identity, dictionary dependency, en/hi storage and fallback. S21B OwnerPropertyContext.tsx 9f1290343c6162976e3172a79e1eec0f1f7c9a99 actual provider, not facade; state hook 8b32aad73a4d009d1bad5cc563b8dfd4573c8acf retains seed/session/listByOwner, sessionStorage selection. Public provider paths and seed host independently gated on full consumer closure.
- S20D4 BLOCKED: 33 verified session paths and six overlapping OwnerAuth paths remain documented pinned minimum; source unchanged since S20D4. OwnerAuth minimum 10 physical paths incl two auth docs (11 incl cumulative inventory); exhaustive impact unknown. OwnerSession minimum 35 before docs, 17 over ceiling. OwnerGuards and legacy OwnerRequireOwner adapter require independent inbound closure; no deletion. Archive request rejected in S20D4; no complete checkout/index obtained. Existing OwnerAuth/LoginAuth implementation overlap (suppression difference), OwnerSession/LoginSession similar storage/migration (type assertion difference), independent LoginGuards and forced-password contract retained.
- Cross-role evidence from S22U/V/W and S20D4 remains bounded: ManagerApi -> OwnerStudents/Rooms/Beds/Properties/Finance; Manager property context/rooms/finance/students consumers, maintenance expense; StudentOperations payment/invoice and distinct StudentStudents onboarding; Staff attendance/Team dependencies; Superadmin plan retrieval/request approval from property/owner create, independent pricing adapter and owner previews. No sample reconnection. Existing OwnerFinance/OwnerProperties/owners compositions and type re-exports predate this work, not new facades. No public service deletion.
- Distinct scopes and overlapping implementations retained: Dashboard/Reports/Finance differing status/date/property metrics, legacy report vs UI BI; OwnerOperations vs Manager complaint lifecycle; bulk property vs single-room vs Manager/Student allocation; OwnerPlans vs Superadmin plans; transient OwnerPricing vs persisted Superadmin adapter; Owner360 random/mock projections vs independent previews; initial subscription vs monthly upgrade; sample Billing/Accounting/Beds/Checkin/Profile vs actual shared storage. No repository-wide duplicate scan or claim of absence.

### Current unresolved dependency and behavior register
These are pre-existing source observations, not fixes or runtime results.

| ID | Evidence | Disposition |
|---|---|---|
| DEP-01 | frontend_manager/manager_lib/manager_api/ManagerApi.ts:5 imports OwnerFood; owner_lib/owner_api/OwnerFood.ts absent from exact tree | Missing path, preserve; no invented Food service. |
| DEP-02 | frontend_manager/manager_components/ManagerAddStudentModal.tsx:71 casts api.students to onboardStudent; ManagerApi binds OwnerStudents which has no onboardStudent | Missing member, preserve; StudentStudents separate. |
| DEP-03 | frontend_student/student_dashboard/student_dashboard_hooks/useStudentDashboard.ts:40–42 dynamic StudentAuth import then api.managerEnquiries.create; StudentAuth only exports authApi methods | Missing member, preserve; Manager enquiry reward grant separate. |
| DEP-04 | owner_lib/owner_api/owners/OwnerUpdate.ts:28,57,77 invokes db.OwnerUpdate; src/lib/storage/db.ts exports update at line 43, not OwnerUpdate | Three malformed member calls, preserve. |
| DEP-05 | owner_lib/owner_api/owner_properties/OwnerCreate.ts:55 uses newPro(p as any).name instead of newProp | Malformed audit expression, preserve earlier writes. |
| ROUTE-01 | useOwnerAuthGuard and login URL config retain /owner/login, /owner/first-login, /owner/dashboard; physical entries frontend_owner/owner_login, owner_first_login, owner_dashboard and canonical auth leaves; no src/app/owner page or root catch-all in tree; inspected next.config literal entries and prior S20D4 evidence do not establish these aliases | Historical compatibility mismatch; no runtime claim; imported constants and other redirect sources require dedicated route inventory. First-login submit uses /frontend_owner/owner_dashboard. Preserve strings and adapters. |
| BEH-01 | Room deletion checks occupied; bulk vacant, single-room available, seed Occupied/Vacant, Student checkout Vacant/null; differing allocation IDs | No normalization or merge. |
| BEH-02 | OwnerStudents empty documents, no-op seed, notice/checkout direct storage; Manager confirmation claims revoke access but Owner checkout does not update USERS | Preserve. |
| BEH-03 | Finance invoice identity/status/month and payment shape differences; repeated electricity full amount add; referral 20% versus separate 5% score flag; global expense-empty seed gate; Payroll first property expense after salary insert | Preserve sequencing, no settlement/idempotency change. |
| BEH-04 | Property plan fallback, unfiltered room/bed counts; bedsPlanned floors*10 vs generation floors*4*2; detail delete only soft-deletes property despite associated-data confirmation | Preserve calculations and writes. |
| BEH-05 | Transient pricing/no-op delete vs guarded persisted Superadmin adapter; Owner360 simulated metrics versus independent previews | No merge or reconnection. |
| EVID-01 | Auth/provider/seed/service inbound consumer gaps, unresolved full route graph, unavailable installed Next guide, no complete pinned archive | Explicit architecture closure blocker. |

DEP-01–05 rechecked from exact current files/tree. Other behavior evidence from current host reads and pinned S22U/V/W documentation, not newly executed runtime. All original expressions and prior changes preserved.

### Prioritized remaining plan (proposed, not executed)
1. **RBG-S23A — Owner route compatibility and legacy composition inventory**: independently bounded source-only pass on physical entries, canonical/legacy adapters, owner_url_config, domain URL configs, Next redirects/rewrites, proxy/middleware and actual navigation callers. Resolve imported constants and concrete/dynamic destinations against tree; document confirmed mappings, missing targets and unknowns. No route or guard change, alias activation or adapter deletion without full closure. Useful while archive prerequisite remains blocked.
2. **Exact revision reference index prerequisite (S20D4 follow-up)**: authenticated read-only exact checkout/archive or equivalent complete index; verify commit/tree; scan all tracked text, relative/absolute/dynamic imports, mocks, typeof, barrels/config/computed references. Deduplicate physical paths, record failures. OwnerAuth atomic move only if complete impact <=18. Do not repeat partial reference checkpoints without new evidence.
3. **Independent retained-path decisions**: OwnerGuards/legacy adapter, OwnerI18n, OwnerPropertyContext, seed host and mixed services each require verified full inbound impact and compliant destination. OwnerSession direct move exceeds 18 even if archive available; retain or seek explicit separate ceiling/policy decision, never bypass.
4. **Separate user-authorized functional remediation only**: DEP-01–05, ROUTE-01 and behavior inconsistencies are not structural edits. Do not repair in current sequence. Runtime/build/backend/security/CI remain excluded.
5. Full architecture qualification requires evidence beyond this source-only checkpoint; portability, runtime and backend/security gates not claimed.

### S22X commit policy
One modified cumulative Markdown path only; no executable/config/test change. Append-only readback, complete before/after nontruncated tree diff and commit parent/remote HEAD verification required. All original source blobs and modes must remain identical.
