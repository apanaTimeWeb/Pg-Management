# Manager compliance A — shared infrastructure, bounded reconciliation

Pin: ad8a39ed39efd05ac94d2dd96ce86c6fe24f1d8a. Both complete prompt rule documents retrieved again; architecture blob 8e572e0af2653e2734d443320f5421901f4c2113; UI/UX blob 5632fc35294a1b2cef8e16bd29400842d04f6dea. See manager_cumulative_reconciliation.md.

## Direct inspection and ownership decisions
All 17 retained TS/TSX files were read at the pin, plus Manager root layout and 12 selected feature consumers. Source inventory: 406 Manager / 2147 repository JS/TS-family files. No exhaustive consumer closure. Local git ls-remote cannot resolve github.com in this environment; connector can read individual pinned files but does not provide a local checkout. No default-branch search treated as target-branch closure.

| File | Observed responsibility and consumer evidence | Decision |
|---|---|---|
| ManagerAddStudentModal | Student onboarding; aggregate rooms, beds, students; session hook | Candidate business component; actual consumers not exhausted; retain |
| ManagerForcePasswordChangeModal | Host shell; shared LoginAuth and LoginSession; direct existing session write | Retain host-integrated auth |
| ManagerLayout | Role root layout mounts shell; navigation, property, session, i18n, modal | Host composition; retain |
| ManagerLayout_constants | Shell MENU_ITEMS; 25 feature config imports | Retain navigation composition; rule compliance partial |
| ManagerPropertyContext | Root provider; shell, food, visitors, finance fees, settings, documents, dashboard | Role context; retain, full ownership not certified |
| ManagerRequireManager | Role root guard; existing session and pathname checks | Retain |
| useManagerSession | Shell, student detail, finance fees, settings, add student modal | Retain session infrastructure |
| useManagerUrlPagination | Enquiries and finance fees hooks; Next navigation and URL query | Generic-looking hook; full consumer closure not established |
| ManagerApi | Aggregate spreads auth and exposes Manager/Owner/Staff contracts; many feature consumers | Business aggregate; not approved global transport; retain pending closure |
| ManagerAuth | Aggregate spread; login and password change contracts | Retain, no duplicate auth |
| ManagerMeals | Aggregate aliases and direct dashboard imports | Food service with dashboard consumer; retain |
| managerCheckin | Aggregate; check-in hooks; direct dependency on managerEnquiries | Retain, preserve onboarding identity/transaction semantics |
| managerDashboard | Aggregate dashboard stats; imports OwnerFinance | Retain pending boundary reconciliation |
| managerEnquiries | Aggregate aliases; enquiry hook direct import; check-in data and service | Retain |
| managerOperations | Aggregate; student directory and attendance use operations; OwnerFinance dependency | Mixed business service; retain |
| ManagerGuards | Session consumer; requireRole | Retain pending complete caller inventory |
| ManagerSession | Guard, property provider, shell, hook, dashboard, authentication screens | Retain |

Additional verified cross-boundary imports: dashboard hook -> OwnerAttendance, StaffStockRequests and ManagerMeals; food hook -> StaffFood; student directory/detail -> OwnerFinance; detail -> StudentOperations; student attendance hook -> staff attendance hook and fixtures. ManagerApi includes existing missing OwnerFood path and existing aliases. Do not repair pre-existing defects. No relocation or duplication on partial closure.

## Safe structural edit
In ManagerApi.ts only, replace six relative Manager service imports with their exact existing absolute @/ paths. All six targets checked against the complete non-truncated pinned tree. Reverse replacement reproduces original source exactly. Import order, imported bindings, aggregate keys and module identity unchanged. Existing unresolved OwnerFood path untouched. Runtime, compiler and full rule compliance NOT_VERIFIED.
