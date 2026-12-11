# Manager Batches 01–13 — bounded cumulative structural reconciliation

## Pins and scope
Original baseline ed9eccfcf4159bf83b29f5b180ddd9584b899ef7 (tree 737cf05c8d9ca8ac338e18e62e906e9372b14b44). Batch 13 912c0bd02343044c88e51698e3943d928c08c087 (tree df0c9ba1512805b8c3a574c770d20c21006e2b7f). All 13 consecutive first-parent commits were checked. Complete rule documents fetched at Batch 13: architecture blob 8e572e0af2653e2734d443320f5421901f4c2113; UI/UX blob 5632fc35294a1b2cef8e16bd29400842d04f6dea. Both unchanged from baseline.

Complete baseline-to-B13 non-truncated tree comparison: 499 added, 175 removed, 24 modified, 2265 unchanged; no file-mode changes. Only outside-role changed path is next.config.ts. Its baseline lines remain present; 63 new lines, 51 literal Manager temporary redirect rules. All 10 removed original page paths have static mappings; all 51 destinations match existing filesystem pages after normalizing query strings and :id. Actual Next.js redirect precedence, parameters and guard behavior NOT_VERIFIED.

## Architecture inventory (source ownership, not portability)
- dashboard: overview, reports, activity_history
- admissions: applications, enquiries
- students: directory, check_in, attendance, leaves, documents
- rooms: management
- finance: fees, expenses
- daily_operations: checklist
- housekeeping: tasks
- maintenance: repairs
- complaints: cases
- visitors: register
- gate_logs: register
- food: execution
- inventory: items
- staff: directory
- staff_attendance: records (source-only; mixed student/staff host)
- broadcasts: announcements
- notifications: inbox
- profile: account
- settings: configuration
- auth: login, first_login (source-only; old route pages retained)

20 documented domains, 29 submodules; all 49 feature docs have matching forbidden/theme docs. Presence only, not certification of required content. Full semantic domain qualification NOT_VERIFIED. Do not invent modules or persistent identities.

## Independently bounded checks
13 commit patches processed. 218/406 Manager TS/TSX/JS/JSX sources reconstructed from complete added-file hunks, with UTF-8 byte length matching final tree and no later observed patch change; not blob-hash verified. On this subset, literal static relative/@/ imports resolve to paths; no detected component/hook/store/schema/API/utility size ceiling violation under filename-based classification. Dynamic imports, package exports, transitive closure and remaining 188 sources NOT_VERIFIED. Separate direct reads of 12 large TSX candidates show 162–275 lines, with no missing direct absolute local imports. These samples overlap possible patch coverage; do not add counts. Exact-blob duplicate scan of all 406 sources finds only two groups of copied error/loading route boundaries (16 each), not proof of absence of semantic duplication. Retain route boundaries.

## Safe executable reconciliation in this commit
Extract existing literal navigation destinations into the existing local URL configuration files for ManagerAuthLoginMain, ManagerAuthFirstLoginMain, and ManagerDashboardOverviewMain. 3 + 2 + 13 = 18 call-site substitutions. Pure literal constants only; existing exports preserved. Remove each added import and reverse each substitution to recover the exact Batch 13 component text. Do not change actual destination strings (including legacy paths, query string, and homepage), handlers, state, UI, auth, calculations or redirect configuration. No renames without consumer closure.

## Remaining gaps (NOT_VERIFIED / partial)
- 28 dotted new .url_config.ts files are not the rule's exact underscore/root convention; staff_attendance source-only submodule has no such config. Existing role registry and legacy configs remain. Full URL call-site adoption and canonical API contracts NOT_VERIFIED; no blind rename or change of path values.
- 17 TS/TSX files remain in manager_components and manager_lib, including ManagerApi aggregate, Auth, Session, Guards, Meals, Checkin, Dashboard, Enquiries, Operations, AddStudentModal, PropertyContext, RequireManager, ForcePasswordChangeModal, shell and hooks. Actual full target-branch consumer closure NOT_VERIFIED. Do not move, duplicate or re-export them based only on names or default-branch search.
- Student detail directly imports StudentOperations and OwnerFinance. ManagerApi imports missing OwnerFood path (pre-existing baseline defect; no repair). Staff-attendance mixed host composition retained. Cross-feature/cross-role business firewall NOT_VERIFIED.
- Authentication route pathname mismatch, distinct shared login/session semantics, existing demo behavior and loading/validation edge cases remain as documented in manager_auth/manager_auth_retained_dependencies.md. No credential, identity, storage, permission or security change.
- Source-level checks do not establish cumulative source reconstruction, runtime equivalence, all import paths, UI/UX, theme/accessibility, standalone mock harness, real API integration, typecheck, lint, build, test or security gates. All NOT_VERIFIED. No approved waiver or production-ready claim.
- Next steps: full pinned checkout source/AST graph and baseline comparison, resolve ownership with actual consumer closure, prove safe config renames and direct adoption, then run mechanical and browser gates. Functional defects require separate authorization.
