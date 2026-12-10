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
