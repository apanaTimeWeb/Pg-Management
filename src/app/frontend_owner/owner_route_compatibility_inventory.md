# RBG-S23A — Owner route compatibility and legacy composition inventory

Status: **PINNED BOUNDED INVENTORY / INBOUND AND FULL ROUTE CLOSURE NOT VERIFIED**.
Baseline commit: `bfedab17d36cf597e75bc52fb5f93ad96bc38b76`; Git tree: `d3db0693508a069cfbbd72e3a63c117ed796ef8f`; branch: `gpt_superadmin_review`.
This is a historical source-evidence ledger, not a new route registry, routing contract, alias activation, or runtime qualification. The rulebook's single responsibility, canonical ownership, public path preservation and no duplicate implementation principles apply. No executable change. Installed Next guides and complete checkout/index are unavailable; prior S20D4 limitation retained.

## Evidence boundary

- Nontruncated recursive tree: 3497 entries; 112 Owner page blobs, 29 Owner layout blobs, 67 URL-config blobs. The complete physical path ledger below is tree evidence, not a claim that every body was re-read. Source inspection in this pass was targeted: Next config including all seven imported redirect constant chains; role registry; relevant domain/leaf URL configurations; root layout, auth guards/hooks, legacy entries, selected domain roots, sidebar and active-state utilities, profile menus, selected property/student/staff callers and unified login. Remaining page/layout bodies, configs, redirect helper internals and navigation consumers require further inspection. No default-branch code search used. One guessed staff hook path returned 404; it is not evidence of missing behavior or a missing import. No full inbound source scan.
- Read committed S19 navigation feature evidence and S20D1–D4 authentication feature evidence, S22X cumulative closure inventory and rulebook. Original documentation is retained unchanged and authoritative for previous findings: [S19](owner_navigation/owner_navigation_features.md), [S20D1–D4](owner_auth/owner_auth_features.md), [S22X](owner_lib/owner_shared_service_closure_inventory.md).
- There is no tracked src/app/owner subtree or root catch-all page in the pinned tree. No Pages Router files found in tree; only tracked Next config is next.config.ts, only tracked proxy/middleware implementation found is src/proxy.ts. Absence statements below concern checked-in physical routing and config, not deployment infrastructure or runtime behavior.

## Configured redirects

Exact Next config source: [next.config.ts](../../../next.config.ts), blob `de5bbc076cd1e6501e65cf48661cafb0436ca2cd`. All 60 Owner entries below specify permanent: false; imported values resolved from the read domain and leaf configs. Destination physical-match check strips only query and converts :id to [id] for tree comparison, not a runtime assertion. Preserve casing and encoded spaces.

| Existing source | Existing destination | Physical target | Expression (where imported) |
|---|---|---|---|
| `/owner/notices` | `/frontend_owner/owner_notices/notices_announcements` | present | `OWNER_NOTICES_ROUTES.legacyRole` → `OWNER_NOTICES_ROUTES.stored` |
| `/owner/food` | `/frontend_owner/owner_food/food_menu` | present | `OWNER_FOOD_MENU_ROUTES.legacyRolePlanner` → `OWNER_FOOD_MENU_ROUTES.page` |
| `/owner/maintenance` | `/frontend_owner/owner_maintenance/management` | present | literal |
| `/frontend_owner/staff/all` | `/frontend_owner/owner_staff/staff_directory` | present | literal |
| `/frontend_owner/staff/managers` | `/frontend_owner/owner_staff/staff_directory?view=managers` | present | literal |
| `/frontend_owner/staff/cooks` | `/frontend_owner/owner_staff/staff_directory?view=cooks` | present | literal |
| `/owner/payroll` | `/frontend_owner/owner_payroll/payroll_disbursements` | present | literal |
| `/frontend_owner/owner_tax` | `/frontend_owner/owner_accounting/accounting_tax` | present | literal |
| `/owner/tax` | `/frontend_owner/owner_accounting/accounting_tax` | present | literal |
| `/frontend_owner/accounts/vendors` | `/frontend_owner/owner_vendors/vendors_directory` | present | literal |
| `/frontend_owner/accounts/reports` | `/frontend_owner/owner_accounting/accounting_transactions?view=reports` | present | literal |
| `/frontend_owner/accounts/income` | `/frontend_owner/owner_accounting/accounting_transactions` | present | literal |
| `/frontend_owner/accounts/expenses` | `/frontend_owner/owner_accounting/accounting_transactions?view=expenses` | present | literal |
| `/frontend_owner/fees_payments/fines` | `/frontend_owner/owner_billing/billing_rent?view=fines` | present | literal |
| `/frontend_owner/fees_payments/refunds` | `/frontend_owner/owner_billing/billing_rent?view=refunds` | present | literal |
| `/frontend_owner/fees_payments/payments` | `/frontend_owner/owner_billing/billing_rent?view=payments` | present | literal |
| `/frontend_owner/fees_payments/receipts` | `/frontend_owner/owner_billing/billing_rent?view=receipts` | present | literal |
| `/frontend_owner/fees_payments/rent` | `/frontend_owner/owner_billing/billing_rent` | present | literal |
| `/frontend_owner/fees_payments/dues` | `/frontend_owner/owner_billing/billing_rent?view=dues` | present | literal |
| `/frontend_owner/attendance` | `/frontend_owner/owner_attendance/attendance_records` | present | literal |
| `/owner/attendance` | `/frontend_owner/owner_attendance/attendance_records?view=staff` | present | literal |
| `/frontend_owner/check_in_out` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records` | present | literal |
| `/frontend_owner/checkin_checkout/checkin` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=checkin` | present | literal |
| `/frontend_owner/checkin_checkout/checkout` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=checkout` | present | literal |
| `/frontend_owner/checkin_checkout/history` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=history` | present | literal |
| `/frontend_owner/checkin_checkout/transfers` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records?view=transfers` | present | literal |
| `/frontend_owner/students/all` | `/frontend_owner/owner_students/students_directory?view=overview` | present | literal |
| `/frontend_owner/students/active` | `/frontend_owner/owner_students/students_directory?view=Active` | present | literal |
| `/frontend_owner/students/pending` | `/frontend_owner/owner_students/students_directory?view=Pending` | present | literal |
| `/frontend_owner/students/notice_period` | `/frontend_owner/owner_students/students_directory?view=Notice%20Period` | present | literal |
| `/frontend_owner/students/checked_out` | `/frontend_owner/owner_students/students_directory?view=Checked%20Out` | present | literal |
| `/frontend_owner/admissions/enquiries` | `/frontend_owner/owner_crm/crm_enquiries` | present | literal |
| `/frontend_owner/admissions/applications` | `/frontend_owner/owner_admissions/admissions_applications` | present | literal |
| `/frontend_owner/admissions/verification` | `/frontend_owner/owner_admissions/admissions_applications?view=Verification` | present | literal |
| `/frontend_owner/admissions/approved` | `/frontend_owner/owner_admissions/admissions_applications?view=Approved` | present | literal |
| `/frontend_owner/admissions/rejected` | `/frontend_owner/owner_admissions/admissions_applications?view=Rejected` | present | literal |
| `/owner/students` | `/frontend_owner/owner_students/students_directory` | present | literal |
| `/owner/students/:id` | `/frontend_owner/owner_students/students_directory/:id` | present | literal |
| `/frontend_owner/pg_management/properties` | `/frontend_owner/owner_properties/properties_directory?view=overview` | present | literal |
| `/frontend_owner/pg_management/buildings` | `/frontend_owner/owner_properties/properties_buildings` | present | literal |
| `/frontend_owner/pg_management/floors` | `/frontend_owner/owner_properties/properties_floors` | present | literal |
| `/frontend_owner/pg_management/info` | `/frontend_owner/owner_properties/properties_information` | present | literal |
| `/frontend_owner/rooms_beds/rooms` | `/frontend_owner/owner_rooms/rooms_directory?view=overview` | present | literal |
| `/frontend_owner/rooms_beds/beds` | `/frontend_owner/owner_beds/beds_directory` | present | literal |
| `/frontend_owner/rooms_beds/occupancy` | `/frontend_owner/owner_beds/beds_directory?view=Occupied` | present | literal |
| `/frontend_owner/rooms_beds/available` | `/frontend_owner/owner_beds/beds_directory?view=Available` | present | literal |
| `/frontend_owner/rooms_beds/maintenance` | `/frontend_owner/owner_beds/beds_directory?view=Maintenance` | present | literal |
| `/frontend_owner/owner_properties/create` | `/frontend_owner/owner_properties/properties_directory/create` | present | literal |
| `/owner/properties/:id` | `/frontend_owner/owner_properties/properties_directory/:id` | present | literal |
| `/owner/rooms/:id` | `/frontend_owner/owner_rooms/rooms_directory/:id` | present | literal |
| `/frontend_owner/reports` | `/frontend_owner/owner_reports/reports_analytics` | present | `OWNER_REPORTS_ROUTES.legacyAnalytics` → `OWNER_REPORTS_ROUTES.analytics` |
| `/owner/reports` | `/frontend_owner/owner_reports/reports_business_intelligence` | present | `OWNER_REPORTS_ROUTES.legacyRole` → `OWNER_REPORTS_ROUTES.businessIntelligence` |
| `/frontend_owner/my_profile` | `/frontend_owner/owner_profile/profile_details` | present | `OWNER_PROFILE_ROUTES.legacy` → `OWNER_PROFILE_ROUTES.details` |
| `/frontend_owner/pg_settings` | `/frontend_owner/owner_settings/settings_configuration/sample` | present | `OWNER_SETTINGS_ROUTES.legacySample` → `OWNER_SETTINGS_ROUTES.sample` |
| `/owner/settings` | `/frontend_owner/owner_settings/settings_configuration` | present | `OWNER_SETTINGS_ROUTES.legacyRole` → `OWNER_SETTINGS_ROUTES.configuration` |
| `/frontend_owner/notifications` | `/frontend_owner/owner_notifications/notifications_inbox` | present | `OWNER_NOTIFICATIONS_ROUTES.legacy` → `OWNER_NOTIFICATIONS_ROUTES.inbox` |
| `/frontend_owner/security_deposit` | `/frontend_owner/owner_security_deposit/security_deposit_records` | present | literal |
| `/frontend_owner/visitors` | `/frontend_owner/owner_visitors/visitors_register` | present | literal |
| `/frontend_owner/leave_outing` | `/frontend_owner/owner_leave_outing/leave_outing_requests` | present | literal |
| `/frontend_owner/activity_audit` | `/frontend_owner/owner_audit/audit_logs` | present | `OWNER_AUDIT_ROUTES.legacy` → `OWNER_AUDIT_ROUTES.logs` |

The other Next redirect entries concern Superadmin and are unchanged. Rewrites: beforeFiles and afterFiles empty; fallback only /frontend_superadmin/superadmin_owners/:id and /superadmin/owners/:id to /frontend_superadmin/superadmin_owners/owners_detail/:id. No Owner rewrite. Imported chains are in owner_notices, owner_food/food_menu, owner_reports, owner_profile, owner_settings, owner_notifications, owner_audit URL configurations; domain constants refer to their existing leaf routes. No new aliases.

## Existing physical redirect adapters (body-confirmed subset)

Paths in this table are relative to /frontend_owner/. Helpers are called with existing searchParams; not every helper implementation was inspected in this pass. Complaint helper actually rebuilds URLSearchParams, excludes view, preserves unrelated repeated values, sets fixed view. Maintenance helper starts with destination query and skips existing fixed keys. Other helper behavior remains unchanged; see prior feature docs.

| Physical entry | Existing destination | Behavior evidence |
|---|---|---|
| `complaints_maintenance/assignments` | `owner_complaints/complaints_tickets?view=assignments` | fixed view via helper |
| `complaints_maintenance/complaints` | `owner_complaints/complaints_tickets?view=complaints` | fixed view via helper |
| `complaints_maintenance/history` | `owner_complaints/complaints_tickets?view=history` | fixed view via helper |
| `complaints_maintenance/maintenance` | `owner_maintenance/maintenance_preventive?view=sample` | fixed view via helper |
| `inventory/items` | `owner_inventory/inventory_items` | query helper |
| `inventory/low_stock` | `owner_inventory/inventory_items/low_stock` | query helper |
| `inventory/stock_in` | `owner_inventory/inventory_stock_in` | query helper |
| `inventory/stock_out` | `owner_inventory/inventory_stock_out` | query helper |
| `inventory/damage_loss` | `owner_inventory/inventory_damage_loss` | query helper |
| `mess_food` | `owner_food/overview` | query helper |
| `mess_food/menu` | `owner_food/food_menu/sample` | query helper |
| `mess_food/meals` | `owner_food/food_meals` | query helper |
| `mess_food/attendance` | `owner_food/food_attendance` | query helper |
| `mess_food/stock` | `owner_inventory/inventory_items/kitchen_stock` | query helper |
| `notices` | `owner_notices/notices_announcements/sample` | query helper |
| `documents` | `owner_documents/documents_directory` | URLSearchParams, repeated values retained |
| `owner_team` | `owner_staff/staff_directory?view=team` | existing view replaced, other values retained |
| `owner_team/[id]` | `owner_staff/staff_directory/[id]` | encoded ID and query retained |
| `owner_team/owner_create` | `owner_staff/staff_directory/create` | query retained |
| `owner_properties/[id]` | `owner_properties/properties_directory/[id]` | encoded ID; no explicit query forwarding |
| `owner_properties/owner_create` | `owner_properties/properties_directory/create` | no explicit query forwarding |
| `owner_rooms/[id]` | `owner_rooms/rooms_directory/[id]` | encoded ID; no explicit query forwarding |
| `owner_students/[id]` | `owner_students/students_directory/[id]` | encoded ID; no explicit query forwarding |
| `owner_food` | `owner_food/food_menu` | query helper; distinct from legacy mess overview |
| `owner_maintenance` | `owner_maintenance/management` | query helper |
| `owner_inventory` | `owner_inventory/inventory_items` | query helper |
| `owner_properties` | `owner_properties/properties_directory` | direct redirect |
| `owner_staff` | `owner_staff/staff_directory` | direct redirect |

Physical composition adapters are not interchangeable with redirects: dashboard/page.tsx composes OwnerDashboardOverviewExecutiveView, owner_dashboard/page.tsx composes OwnerDashboardOverviewMain (distinct views/boundaries); owner_login and canonical owner_auth/auth_login compose OwnerAuthLoginMain; owner_first_login and canonical owner_auth/auth_first_login compose OwnerAuthFirstLoginMain. owner_finance directly composes OwnerFinanceMain, not a redirect. Staff canonical details/create compose their respective Main components. Do not delete physical entries or conflate these views. Parenthesized route groups (owner_food_overview) and (owner_maintenance_management) are omitted from URL segments; their physical paths remain unchanged. Static create and dynamic [id] entries are distinct. No claim that all canonical layout and root default redirects have been inspected.

## Authentication and navigation evidence

- Root layout: canonical OwnerAuthRequireOwner (local alias OwnerRequireOwner) → OwnerI18nProvider → OwnerPropertyProvider → OwnerNavigationHost → children. Legacy OwnerRequireOwner remains an independent composition adapter, not proof of an additional guard implementation. Guard calls seedIfNeeded before getSession; pathname.includes('/owner/login'); unauthenticated/non-owner replaces /owner/login unless isLoginPage; owner on login replaces /owner/first-login or /owner/dashboard; forced password path condition includes('/owner/first-login'); useEffect dependencies [router, pathname]. Canonical and legacy physical auth entries inherit the same layout. Do not change guard predicates.
- useOwnerAuthLogin sets session then pushes firstLogin or dashboard from OWNER_AUTH_LOGIN_ROUTES: /owner/first-login and /owner/dashboard. useOwnerAuthFirstLogin calls changePassword, mutates mustChangePassword, sets session then pushes /frontend_owner/owner_dashboard (present). Unified frontend_login/page.tsx computes `/frontend_${user.role}/${user.role}_dashboard` (Owner substitution is /frontend_owner/owner_dashboard, present); cook special destination /frontend_cook/dashboard. Other computed values are not exhaustively verified. Host clearSession then router.push('/'); root destination recorded as literal, not newly repaired.
- src/proxy.ts: publicPaths includes /login, /owner-request, /, /superadmin/login, /manager/login, /owner/login, /staff/login, /student/login. Reads session_token for non-public paths; calls NextResponse.next(), sets x-tenant-id mock-tenant-id. No redirect/rewrite; matcher excludes api, _next/static, _next/image and favicon.ico. Public path designation is not route existence. No src/middleware.ts (404 and absent tree). No authentication repair.
- Canonical OWNER_NAVIGATION_ITEMS registry has dashboard /frontend_owner/dashboard, properties/buildings/floors/info, rooms/beds, students, CRM/admissions, check-in/out, billing, security deposit, accounts, vendors, staff, food overview, attendance, leave/outing, visitors, complaints/maintenance, inventory, sample notices, documents, analytics, notifications, sample settings, audit, profile. It consumes existing leaf/domain constants; role OWNER_URLS is a separate mixed historical registry and API prefix, not equivalent. The active-state resolver strips query for group matching; ordinary child matching compares pathname to sub.href, special complaint view matching uses parsed searchParams and exact configured view, maintenance matches whole domain, inventory Items matches items or kitchenStock. Do not normalize ordinary query behavior. Profile desktop links details and ?tab=personal/security/sessions; mobile details/personal/security. Existing sample sidebar views differ from stored role URLs for notices/settings/reports/food. No route contract changes.
- Actual inspected consumers: OwnerPropertiesDirectoryMain lines 46,64 use routes.create and line 80 routes.detail(property.id); OwnerStudentsDirectoryMain line 277 routes.detail(t.profile.id); staff create Main lines 40,69 and detail Main lines 55,70 use team (?view=team). Staff details reads params.id as string or null. Registry staff details(id) encodes id; legacyTeamDetails(id) uses raw interpolation and legacyTeamCreate is /owner/team/create, not a verified alias. These constants do not prove actual callers. OwnerRoomsDirectoryMain inspected but no direct navigation call established in selected source. Remaining child components/hooks, all role consumers and dynamic destinations unverified.

## Historical destination classification

Role OWNER_URLS retains DASHBOARD, PROPERTIES, PROPERTIES_CREATE, ROOMS, STUDENTS, TEAM, TEAM_CREATE, PAYROLL, FINANCE, ATTENDANCE, COMPLAINTS, TAX and SUBSCRIPTION historical /owner paths, plus canonical Inventory/Maintenance/Food/Reports/Notices/Documents/Audit/Profile/Settings constants and API_BASE /api/v1/owner (API prefix, not page). Authentication and staff configs also declare historical paths. The following status is against physical pages and Next config only; no assertion of inbound usage for every declaration.

| Declared or computed historical destination | Checked-in physical/redirect evidence |
|---|---|
| `/owner/dashboard` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/properties` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/properties/create` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/rooms` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/students` | explicit Next redirect |
| `/owner/team` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/team/create` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/team/:id` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/payroll` | explicit Next redirect |
| `/owner/finance` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/attendance` | explicit Next redirect |
| `/owner/complaints` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/tax` | explicit Next redirect |
| `/owner/subscription` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/login` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/owner/first-login` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/manager/login` | no matching physical page or explicit configured redirect found; retained historical URL |
| `/staff/login` | no matching physical page or explicit configured redirect found; retained historical URL |
 
Dynamic redirect sources /owner/students/:id, /owner/properties/:id, /owner/rooms/:id have explicit targets, unlike corresponding historical base URLs for properties/rooms. /owner/team/:id is a pattern inferred from the actual template expression, not a configured alias. Actual computed concrete IDs, query combinations and all deployment/inbound paths are not verified. Do not convert unknown computed paths to confirmed missing destinations. ROUTE-01 remains open, with the three auth historical paths now checked against imported redirect chains.

## Retained blockers and next action

S20D4: OwnerAuth exhaustive exact-branch consumer prerequisite; known minimum 10 physical paths including two auth docs (11 with cumulative inventory), not authorization. OwnerSession 33 known reference paths + add/delete = minimum 35 physical paths before docs; direct move exceeds 18. OwnerGuards and legacy OwnerRequireOwner independent inbound closure remain blocked. Preserve provider, seed, service paths and overlap. S22X DEP-01–05, ROUTE-01, BEH-01–05, EVID-01 remain open without remediation; refer to exact cumulative register for details. No S07/S19/S20/S21/S22 change. Next justified S23B: complete remaining pinned page/layout and URL-config body inspection, resolve actual navigation callsites and query helpers, distinguish actual unsupported routes from unverified computed paths; complete source index prerequisite remains separate. No deletion or alias activation; only meaningful doc work within 18 paths. Runtime/build/backend/security/CI excluded.

## Physical page ledger (all tracked Owner pages, tree only)

| Physical path relative to frontend_owner | Derived route | Blob SHA |
|---|---|---|
| `complaints_maintenance/assignments/page.tsx` | `/frontend_owner/complaints_maintenance/assignments` | `bf782f5297594e67a34701a6085a0efe62cc410f` |
| `complaints_maintenance/complaints/page.tsx` | `/frontend_owner/complaints_maintenance/complaints` | `393cfd6dccd9a268755d458fb8fdf730330047f5` |
| `complaints_maintenance/history/page.tsx` | `/frontend_owner/complaints_maintenance/history` | `063a232ecb1a5e6fc9a7f39f3203f428c0ed3f08` |
| `complaints_maintenance/maintenance/page.tsx` | `/frontend_owner/complaints_maintenance/maintenance` | `b5248a9162c996c489cd4f0e75d10b5a5de4c9e8` |
| `dashboard/page.tsx` | `/frontend_owner/dashboard` | `a865d953fdc2a325b852d38e5d982228a7eb6df1` |
| `documents/page.tsx` | `/frontend_owner/documents` | `38e39cf234c2655cca109d7c6e9eaf446cb4901f` |
| `inventory/damage_loss/page.tsx` | `/frontend_owner/inventory/damage_loss` | `8b2320803baf70aba7fd73d6d33ad7f326c8d40a` |
| `inventory/items/page.tsx` | `/frontend_owner/inventory/items` | `5f31f503649617983c9c681fd435c8d6dd1ef431` |
| `inventory/low_stock/page.tsx` | `/frontend_owner/inventory/low_stock` | `ce844e1015149b1a2f683ab159d2a3f584ab44c3` |
| `inventory/stock_in/page.tsx` | `/frontend_owner/inventory/stock_in` | `4132f65eef2b0cf8da5a802fdb01e591e96918a2` |
| `inventory/stock_out/page.tsx` | `/frontend_owner/inventory/stock_out` | `222c17d7e2b68b95b6cc78725283f449bdaa6fbc` |
| `mess_food/attendance/page.tsx` | `/frontend_owner/mess_food/attendance` | `2c00c58b40c71592d515711252d62cfa319364da` |
| `mess_food/meals/page.tsx` | `/frontend_owner/mess_food/meals` | `286b966f8cf4e5de57324ac92b25a58497d3fbb7` |
| `mess_food/menu/page.tsx` | `/frontend_owner/mess_food/menu` | `967e0e6c1b84d033ace16fb979c438a8ee240751` |
| `mess_food/page.tsx` | `/frontend_owner/mess_food` | `4dd31aa786dbb27c25d77557c87388e2743c4f48` |
| `mess_food/stock/page.tsx` | `/frontend_owner/mess_food/stock` | `d8f422589db61ee145f40644cba7e090880ec11d` |
| `notices/page.tsx` | `/frontend_owner/notices` | `8745a634668f642607b346ae1f3ac7c8e933ea9c` |
| `owner_accounting/accounting_tax/page.tsx` | `/frontend_owner/owner_accounting/accounting_tax` | `f67c7b180c87140ff7885f73714bbb36b531b8ea` |
| `owner_accounting/accounting_transactions/page.tsx` | `/frontend_owner/owner_accounting/accounting_transactions` | `f14a54e0d8966b15693ee17cd4681d74c27df4fa` |
| `owner_accounting/page.tsx` | `/frontend_owner/owner_accounting` | `69e50061ffa444a4239462ef3530343f07c77f07` |
| `owner_admissions/admissions_applications/page.tsx` | `/frontend_owner/owner_admissions/admissions_applications` | `ea6299a6e5a7c4fd3d38a9d6f3c67c86a47a6f0c` |
| `owner_admissions/page.tsx` | `/frontend_owner/owner_admissions` | `f09e3cc9a4db7ff20c45c43762a055a437d58212` |
| `owner_attendance/attendance_records/page.tsx` | `/frontend_owner/owner_attendance/attendance_records` | `d30a20ecd300aba66b4bf8e9a1955d53e29f1ce8` |
| `owner_attendance/page.tsx` | `/frontend_owner/owner_attendance` | `cf17ff0e846c2d53d9f5125f6f7ca623ada2466f` |
| `owner_audit/audit_logs/page.tsx` | `/frontend_owner/owner_audit/audit_logs` | `b75ae0f186d10192fdebc2383643d8f58cd955e7` |
| `owner_audit/page.tsx` | `/frontend_owner/owner_audit` | `d2a8b3da68320a25ad32ed4b735c23cbb5a062a4` |
| `owner_auth/auth_first_login/page.tsx` | `/frontend_owner/owner_auth/auth_first_login` | `b98c2f5755be0c7488fdd483e0b841fa14375292` |
| `owner_auth/auth_login/page.tsx` | `/frontend_owner/owner_auth/auth_login` | `7b7269c069b7d9121901b5d4e63fe83177e2aa32` |
| `owner_beds/beds_directory/page.tsx` | `/frontend_owner/owner_beds/beds_directory` | `2d1bb1d97cd49a64426d0ac662206409ffc92987` |
| `owner_beds/page.tsx` | `/frontend_owner/owner_beds` | `d0c8a232fdc2a1f27d474d662c53fb5e08e5b57e` |
| `owner_billing/billing_rent/page.tsx` | `/frontend_owner/owner_billing/billing_rent` | `f6234f433e9fbecafbd8d48d50374fdf871d84cf` |
| `owner_billing/page.tsx` | `/frontend_owner/owner_billing` | `5e3e390ae9dce4608025c582117118b8323e8253` |
| `owner_checkin_checkout/checkin_checkout_records/page.tsx` | `/frontend_owner/owner_checkin_checkout/checkin_checkout_records` | `99f802cb33a0011b6cfd99b5a26b23b778c594ef` |
| `owner_checkin_checkout/page.tsx` | `/frontend_owner/owner_checkin_checkout` | `ea6343d4d63e59c3a770fcd830677cc3b51d69d7` |
| `owner_complaints/complaints_tickets/page.tsx` | `/frontend_owner/owner_complaints/complaints_tickets` | `24800fb46120b1d2bea660e03533599b562675dd` |
| `owner_complaints/page.tsx` | `/frontend_owner/owner_complaints` | `009921f6f324cf5a575d2f0ef94db1c039de640b` |
| `owner_crm/crm_enquiries/page.tsx` | `/frontend_owner/owner_crm/crm_enquiries` | `477bdd8ae46bd6881b71ab50e39497b386fd21ba` |
| `owner_crm/page.tsx` | `/frontend_owner/owner_crm` | `3262cf31dc51428e39938419f5e34ce061ece5dd` |
| `owner_dashboard/page.tsx` | `/frontend_owner/owner_dashboard` | `43731f41fe09d42fffaaa64558eaeda67d34651b` |
| `owner_documents/documents_directory/page.tsx` | `/frontend_owner/owner_documents/documents_directory` | `6f16fc549c3ba33573effa5a45f68d8cee90c5b7` |
| `owner_documents/page.tsx` | `/frontend_owner/owner_documents` | `c825b06b0410ea685e32173d33bfec921ce5095c` |
| `owner_finance/page.tsx` | `/frontend_owner/owner_finance` | `a87c56e94188c3d279f9a56f4a2b852aaeb9edb0` |
| `owner_first_login/page.tsx` | `/frontend_owner/owner_first_login` | `1d50d8f632f9098696cf960ac06f16b62e90942c` |
| `owner_food/(owner_food_overview)/overview/page.tsx` | `/frontend_owner/owner_food/overview` | `0c655ad45d568638bbccc8254fafe72e40559d50` |
| `owner_food/food_attendance/page.tsx` | `/frontend_owner/owner_food/food_attendance` | `41d0842db198ee4c39f734f9b7a646d09923404e` |
| `owner_food/food_meals/page.tsx` | `/frontend_owner/owner_food/food_meals` | `b2c193a5bbf362edae1533fdc5c347bef0503223` |
| `owner_food/food_menu/page.tsx` | `/frontend_owner/owner_food/food_menu` | `92e6537b5867db0d7a9fdbdf6ae53c39deb39119` |
| `owner_food/food_menu/sample/page.tsx` | `/frontend_owner/owner_food/food_menu/sample` | `8d6dcd0e8226936830b968e28ea0c1c084c618ca` |
| `owner_food/food_wastage/page.tsx` | `/frontend_owner/owner_food/food_wastage` | `76ec102391486f452098f27613a8fbe2227ef604` |
| `owner_food/page.tsx` | `/frontend_owner/owner_food` | `f803021c0089ff62765ff7403433130a6311d402` |
| `owner_inventory/inventory_damage_loss/page.tsx` | `/frontend_owner/owner_inventory/inventory_damage_loss` | `4f565b2b2753569297df655a45761292b3722693` |
| `owner_inventory/inventory_items/kitchen_stock/page.tsx` | `/frontend_owner/owner_inventory/inventory_items/kitchen_stock` | `f8aeb5d622d2ff0305e28f024356c1a9c525133a` |
| `owner_inventory/inventory_items/low_stock/page.tsx` | `/frontend_owner/owner_inventory/inventory_items/low_stock` | `d2849279377fa93152cccba1ca399c0358562839` |
| `owner_inventory/inventory_items/page.tsx` | `/frontend_owner/owner_inventory/inventory_items` | `b245a70ef8d679954c378e6bf9b0268511e190c6` |
| `owner_inventory/inventory_stock_in/page.tsx` | `/frontend_owner/owner_inventory/inventory_stock_in` | `3f38a7e8be09b67cd11a012b497b0589df0859d6` |
| `owner_inventory/inventory_stock_out/page.tsx` | `/frontend_owner/owner_inventory/inventory_stock_out` | `f9e06046eb947e025e4154fa876f2d73b9368906` |
| `owner_inventory/page.tsx` | `/frontend_owner/owner_inventory` | `169eb88e45eb03cce2491aa33c632e6fbabf703f` |
| `owner_leave_outing/leave_outing_requests/page.tsx` | `/frontend_owner/owner_leave_outing/leave_outing_requests` | `df23a8f89f901afe9b0814c2189287428fa60fa8` |
| `owner_leave_outing/page.tsx` | `/frontend_owner/owner_leave_outing` | `6d64a239eab357dfec4ca737e7d5c8154076f7b7` |
| `owner_login/page.tsx` | `/frontend_owner/owner_login` | `9173adc08c76175784da4bb5dd13b2b52bcf566f` |
| `owner_maintenance/(owner_maintenance_management)/management/page.tsx` | `/frontend_owner/owner_maintenance/management` | `1afbf89a64ad6a162b666396d0a9b880a0561472` |
| `owner_maintenance/maintenance_contracts/page.tsx` | `/frontend_owner/owner_maintenance/maintenance_contracts` | `65d0f2631b6d8a60c97773cf8721d90bed800959` |
| `owner_maintenance/maintenance_preventive/page.tsx` | `/frontend_owner/owner_maintenance/maintenance_preventive` | `f880c30135b9493a19dcdc472051e083e2aafb3f` |
| `owner_maintenance/page.tsx` | `/frontend_owner/owner_maintenance` | `f71cb5ae4ca8bf2b369293523fa81f143adefd47` |
| `owner_notices/notices_announcements/page.tsx` | `/frontend_owner/owner_notices/notices_announcements` | `bd2af99d70501cc7912d447dd2e8d754171cbbec` |
| `owner_notices/notices_announcements/sample/page.tsx` | `/frontend_owner/owner_notices/notices_announcements/sample` | `e3adff7f77095950472d37de363b60bb3a009e5c` |
| `owner_notices/page.tsx` | `/frontend_owner/owner_notices` | `b08461c7d3535b90332e655d2ed9a682bcec71aa` |
| `owner_notifications/notifications_inbox/page.tsx` | `/frontend_owner/owner_notifications/notifications_inbox` | `0be68f734113afd4f3b05641b5fa44f01c71185f` |
| `owner_notifications/notifications_preferences/page.tsx` | `/frontend_owner/owner_notifications/notifications_preferences` | `6cc298e5ab74599f3debbf647cd790b63834102c` |
| `owner_notifications/page.tsx` | `/frontend_owner/owner_notifications` | `fb5534886a86316def7bcd45dad9fd6e8ccb7f71` |
| `owner_payroll/page.tsx` | `/frontend_owner/owner_payroll` | `505fd1e3fc8d46c3a36767d9659bca5b402fab75` |
| `owner_payroll/payroll_disbursements/page.tsx` | `/frontend_owner/owner_payroll/payroll_disbursements` | `1854c932a47766daf2d1fc363f3aca0699b34ef2` |
| `owner_profile/page.tsx` | `/frontend_owner/owner_profile` | `3f4f83cb4403ed13de6d3ddcb679429bdd780a98` |
| `owner_profile/profile_details/page.tsx` | `/frontend_owner/owner_profile/profile_details` | `37a1d97d83c97b25846c25b6510e52270e6f4706` |
| `owner_properties/[id]/page.tsx` | `/frontend_owner/owner_properties/[id]` | `a3e70173880c09274a12e27476311f6af52b892c` |
| `owner_properties/owner_create/page.tsx` | `/frontend_owner/owner_properties/owner_create` | `bfbdd60baecbcff5c98fc7031cf0542485045dde` |
| `owner_properties/page.tsx` | `/frontend_owner/owner_properties` | `20bf8d85b6d27e3af8d2769383f176f3420029cb` |
| `owner_properties/properties_buildings/page.tsx` | `/frontend_owner/owner_properties/properties_buildings` | `5d0719e84919d8764e7b52b9eed2462777540a50` |
| `owner_properties/properties_directory/[id]/page.tsx` | `/frontend_owner/owner_properties/properties_directory/[id]` | `f361176b41600d8f0e765ae857043251f27e9d5a` |
| `owner_properties/properties_directory/create/page.tsx` | `/frontend_owner/owner_properties/properties_directory/create` | `3d77823612e9767f60b9f5ed4ac0aee38e263b06` |
| `owner_properties/properties_directory/page.tsx` | `/frontend_owner/owner_properties/properties_directory` | `22c93cb38f7da1ad6731cb18793588ea449d2423` |
| `owner_properties/properties_floors/page.tsx` | `/frontend_owner/owner_properties/properties_floors` | `c442cfabd5ee52c614aa00bb41f21220ebd5a984` |
| `owner_properties/properties_information/page.tsx` | `/frontend_owner/owner_properties/properties_information` | `e31f9483bfa617335e5291e234568357b26c6ff0` |
| `owner_reports/page.tsx` | `/frontend_owner/owner_reports` | `f15b6a721566db1526a11df7c843c054731a02ae` |
| `owner_reports/reports_analytics/page.tsx` | `/frontend_owner/owner_reports/reports_analytics` | `f4b101a6a1f6e152d7c95ebad7ae381ea880d535` |
| `owner_reports/reports_business_intelligence/page.tsx` | `/frontend_owner/owner_reports/reports_business_intelligence` | `dd5ae0c3b57d9445f4a1e3c3af14f4d0a3a0b7d4` |
| `owner_rooms/[id]/page.tsx` | `/frontend_owner/owner_rooms/[id]` | `80a51eac6ba7190d10413cff41a54869c86d24cd` |
| `owner_rooms/page.tsx` | `/frontend_owner/owner_rooms` | `492bcd53e83622b667369b726241ef59803838e3` |
| `owner_rooms/rooms_directory/[id]/page.tsx` | `/frontend_owner/owner_rooms/rooms_directory/[id]` | `a994388dab2e0c1f274b18421f2f202bac5cf7ed` |
| `owner_rooms/rooms_directory/page.tsx` | `/frontend_owner/owner_rooms/rooms_directory` | `342a74b18972c71a2db0781f7447ea8cb70cbc98` |
| `owner_security_deposit/page.tsx` | `/frontend_owner/owner_security_deposit` | `c3ea564f638cb78b0685d2b44f47beb0514756b4` |
| `owner_security_deposit/security_deposit_records/page.tsx` | `/frontend_owner/owner_security_deposit/security_deposit_records` | `98870c1d2a4d95c0be97efcc753e5bf0d21f3aca` |
| `owner_settings/page.tsx` | `/frontend_owner/owner_settings` | `61310cb7bacac3307467144c5a84b3d3fe3f35cd` |
| `owner_settings/settings_configuration/page.tsx` | `/frontend_owner/owner_settings/settings_configuration` | `7524fb7c0805a9cd60a92bf9af27599dcd1e4c0a` |
| `owner_settings/settings_configuration/sample/page.tsx` | `/frontend_owner/owner_settings/settings_configuration/sample` | `56af54ae43d39df8a79fa568c1868fd13773f1f5` |
| `owner_staff/page.tsx` | `/frontend_owner/owner_staff` | `d484394dced7467f6313a8fb39dc82c52a4a96b9` |
| `owner_staff/staff_directory/[id]/page.tsx` | `/frontend_owner/owner_staff/staff_directory/[id]` | `82ea0e806c9d06b1698283a0fac7e5034040f536` |
| `owner_staff/staff_directory/create/page.tsx` | `/frontend_owner/owner_staff/staff_directory/create` | `fc59e238953ef5a11440ec5ec074191ec67ce180` |
| `owner_staff/staff_directory/page.tsx` | `/frontend_owner/owner_staff/staff_directory` | `c9151be25738d223ddf38885f47a27ec92d9b639` |
| `owner_students/[id]/page.tsx` | `/frontend_owner/owner_students/[id]` | `a2c14674134fcd00ccfbdaed5c23526994f7e0dc` |
| `owner_students/page.tsx` | `/frontend_owner/owner_students` | `aa797e1ff297ba8a97a626b0ca9904420a0b653d` |
| `owner_students/students_directory/[id]/page.tsx` | `/frontend_owner/owner_students/students_directory/[id]` | `985247e274b477b5f8803b47290b79ef0238346a` |
| `owner_students/students_directory/page.tsx` | `/frontend_owner/owner_students/students_directory` | `5c066d4e9d5afafb521f2663937c127460294eaf` |
| `owner_subscription/page.tsx` | `/frontend_owner/owner_subscription` | `5fd2e1debabb19d7df677750a0433416bd188bff` |
| `owner_subscription/subscription_plans/page.tsx` | `/frontend_owner/owner_subscription/subscription_plans` | `d023dfb97f7fe27f6fd201568330e1544e79e61f` |
| `owner_team/[id]/page.tsx` | `/frontend_owner/owner_team/[id]` | `2977b4742882c528b63396a26abe11d47c38e371` |
| `owner_team/owner_create/page.tsx` | `/frontend_owner/owner_team/owner_create` | `7b4a9acee18c4f9448fb7d74e5b180c1c65a8b4d` |
| `owner_team/page.tsx` | `/frontend_owner/owner_team` | `2ad8d8443da912a849ba2fccb997f0b84a5b9b67` |
| `owner_vendors/page.tsx` | `/frontend_owner/owner_vendors` | `52db0c4f3c0fb3df079d5358be3420c04f5cba16` |
| `owner_vendors/vendors_directory/page.tsx` | `/frontend_owner/owner_vendors/vendors_directory` | `8e464e8ed42f7569663c216dc7f44b77dd9e3cee` |
| `owner_visitors/page.tsx` | `/frontend_owner/owner_visitors` | `2549f893ada8640e0d987d5647d4cd49350ed775` |
| `owner_visitors/visitors_register/page.tsx` | `/frontend_owner/owner_visitors/visitors_register` | `cdd0cd4a2c25c2ff17c6a4e8dd5ea1e7452b1c96` |

## Physical layouts (tree only)

| Physical path relative to frontend_owner | Blob SHA |
|---|---|
| `layout.tsx` | `886c5268630041a22c5e3ccd007fb41af33e4349` |
| `owner_accounting/layout.tsx` | `27580cbb83c21e01d68421c18fffe1d545776c0b` |
| `owner_admissions/layout.tsx` | `565bf9a63402be4137bcd8814818b949eedecc6e` |
| `owner_attendance/layout.tsx` | `cb83534837abeb8ccbccf8a35199dbd3988eb38c` |
| `owner_audit/layout.tsx` | `9dc8db18615c4ae09e82b195efdf373e510bfa2b` |
| `owner_beds/layout.tsx` | `f566fd5948df31db868989eaa98a2a15632a925e` |
| `owner_billing/layout.tsx` | `7cfdff9bfa3af106dd56b5568d7f19d143756fea` |
| `owner_checkin_checkout/layout.tsx` | `4dcb8db0d8d3db67389c90f87eca66492966b8f6` |
| `owner_complaints/layout.tsx` | `1efbb45b770586361deba81abc37d573a3c30838` |
| `owner_crm/layout.tsx` | `25803699e5ffb6a1a70e1a439e773fb88a836611` |
| `owner_documents/layout.tsx` | `f8cce874eec7c02b1dbd4fc1f67711fc47dad035` |
| `owner_food/layout.tsx` | `09dcc8d828c53d620e71ce6e2c350dcad838b898` |
| `owner_inventory/layout.tsx` | `4e6d71113bc0c62b79563114f01fb966be9a8a7d` |
| `owner_leave_outing/layout.tsx` | `30108d9459c1f2c293f24ce513a5e3ee411d67bd` |
| `owner_maintenance/layout.tsx` | `e0a4690a01f7405645a8163e487dc5564b97d42a` |
| `owner_notices/layout.tsx` | `10b3f8165d2ffcfd4f1877c530f861d492a166d6` |
| `owner_notifications/layout.tsx` | `3e31a74f9611d8d34255820edd51e976e5d67312` |
| `owner_payroll/layout.tsx` | `fb5372f3b9c66c28141aeefb2610dc3b5c7dfcbc` |
| `owner_profile/layout.tsx` | `7dc87ea2083aad764f7f27ab8534cb815a3ad777` |
| `owner_properties/layout.tsx` | `78316397252d86168940908ca8b1a18c796bc9ad` |
| `owner_reports/layout.tsx` | `aac5210ac555701febf5c6fd9fdceec4d7da7430` |
| `owner_rooms/layout.tsx` | `6e5169c3b40e69a9a29ba3198e72fc1a498f64de` |
| `owner_security_deposit/layout.tsx` | `30108d9459c1f2c293f24ce513a5e3ee411d67bd` |
| `owner_settings/layout.tsx` | `6464457a522d84541a2d030c6eafe2b24c3170c6` |
| `owner_staff/layout.tsx` | `c947cbcc51d87895d928e59dad34ba8af4aabe33` |
| `owner_students/layout.tsx` | `ef462984dea44c87ad0248b75cdc003ec44fd4a7` |
| `owner_subscription/layout.tsx` | `ed837006296c0870876aa8aef03aa8341e66b856` |
| `owner_vendors/layout.tsx` | `54e808516d96ca92e8925689e6ba43cfd173a3dc` |
| `owner_visitors/layout.tsx` | `30108d9459c1f2c293f24ce513a5e3ee411d67bd` |

## URL config path ledger (tree only, not all body-inspected)

| Physical path relative to frontend_owner | Blob SHA |
|---|---|
| `owner_accounting/accounting_tax/config/owner_accounting_tax.url_config.ts` | `cfb5173a02855422b0454cbcbd852b585519c884` |
| `owner_accounting/accounting_transactions/config/owner_accounting_transactions.url_config.ts` | `19a03c13eba9f8845892991301f0ea4b03d32552` |
| `owner_admissions/admissions_applications/config/owner_admissions_applications.url_config.ts` | `156340e6a7ba46001459e0d6d340621d59ed55cf` |
| `owner_attendance/attendance_records/config/owner_attendance_records.url_config.ts` | `2afdc52c24a10aeb229629ca7df7158f5a1a8e64` |
| `owner_attendance/url_config.ts` | `b866ab0ec5351da059bfffc3441d873826c199af` |
| `owner_audit/audit_logs/owner_audit_logs_url_config.ts` | `620e44384a4674284179b0faaf2ffdf1da65637b` |
| `owner_audit/owner_audit_url_config.ts` | `db54ddc8109dffaf58e34149c46e3adb8c8c14ad` |
| `owner_auth/auth_first_login/owner_auth_first_login_url_config.ts` | `58e5e65cff65be149ab58592e9d6a420a512145f` |
| `owner_auth/auth_login/owner_auth_login_url_config.ts` | `66d6fefac08f87c13c4799397ca9996d45c9d8c3` |
| `owner_beds/beds_directory/config/owner_beds_directory.url_config.ts` | `866ea531adeb57a6d52b915a9404b6d25884bc43` |
| `owner_billing/billing_rent/config/owner_billing_rent.url_config.ts` | `9c1c86ba27ca138858ebc45872d34c4bff817ca7` |
| `owner_checkin_checkout/checkin_checkout_records/config/owner_checkin_checkout_records.url_config.ts` | `680485b64958beb4b3943a2cb0b9bb650ac44412` |
| `owner_complaints/complaints_tickets/owner_complaints_tickets_url_config.ts` | `7f001fb3436c0f84886cdadd5b2a990881e7b0d0` |
| `owner_crm/crm_enquiries/config/owner_crm_enquiries.url_config.ts` | `d6ca5c8ae20e7253999373e00b07d67a959185c1` |
| `owner_dashboard/dashboard_overview/config/owner_dashboard_overview.url_config.ts` | `bb3beaae679506cdb92296388dc795c669dd9324` |
| `owner_dashboard/url_config.ts` | `289d65d969e2f36782a30b8d9f19b5cd20e80750` |
| `owner_documents/documents_directory/owner_documents_directory_url_config.ts` | `72fd7e14d5b0d7b9cb0f4c17c6324857956b15f1` |
| `owner_documents/owner_documents_url_config.ts` | `5785a8cab6ff8485c17cb006a05a191032a7edef` |
| `owner_finance/url_config.ts` | `db9949aceb494a50aa86c7464262dd687c753cac` |
| `owner_first_login/url_config.ts` | `95957d0df0c296211fd2439570d34f3bd274da4f` |
| `owner_food/food_attendance/owner_food_attendance_url_config.ts` | `0a9a3dc4bd8334b52e13f8d6b9426451865555af` |
| `owner_food/food_meals/owner_food_meals_url_config.ts` | `4ebe6a23f00ece578d1950f6584a62c6400bc997` |
| `owner_food/food_menu/owner_food_menu_url_config.ts` | `ef3f941341b698e01fbc52ff929ede2acb3925ea` |
| `owner_food/food_wastage/owner_food_wastage_url_config.ts` | `9ae850ca7408ad4e47b09b47d312b439121bdef8` |
| `owner_food/owner_food_url_config.ts` | `b19d6f74d3ccddba171629c0cbff5b23fe3e4f91` |
| `owner_inventory/inventory_damage_loss/owner_inventory_damage_loss_url_config.ts` | `efadb4cd39b1a6e9a08db508968f11cbe86cea6c` |
| `owner_inventory/inventory_items/owner_inventory_items_url_config.ts` | `41e4dc93edfa68ec735d6768a234971fc77d49f1` |
| `owner_inventory/inventory_stock_in/owner_inventory_stock_in_url_config.ts` | `8c8fe8dc7101f0511066028c7bab741893a8c5b4` |
| `owner_inventory/inventory_stock_out/owner_inventory_stock_out_url_config.ts` | `9e21f71ca74aff6dd106f85713b8fa8c9724db9a` |
| `owner_inventory/owner_inventory_url_config.ts` | `cd9a54246112ea9690343a60a7f3925fb991dbbf` |
| `owner_leave_outing/leave_outing_requests/config/owner_leave_outing_requests.url_config.ts` | `25a229dc2566667eaa47ba4b8412d473b0bf0d71` |
| `owner_login/url_config.ts` | `2763d44ea67ff5e286950193c001725171fbb8e0` |
| `owner_maintenance/maintenance_contracts/owner_maintenance_contracts_url_config.ts` | `3f0397aff6d775fa66cece660829adb54f504780` |
| `owner_maintenance/maintenance_preventive/owner_maintenance_preventive_url_config.ts` | `380038293e0843bd402160b6943651b54f273f71` |
| `owner_maintenance/owner_maintenance_url_config.ts` | `d155f4d067c9745d86f128c2bac3dab20ef90e73` |
| `owner_notices/notices_announcements/owner_notices_announcements_url_config.ts` | `8075cdc1fbde64b6a4a04577a003c651354336dd` |
| `owner_notices/owner_notices_url_config.ts` | `4927989875327bbabcbc16d152addd59204c64e5` |
| `owner_notifications/notifications_inbox/owner_notifications_inbox_url_config.ts` | `fea402df6cd0db313962c3b99ae773fa7ec5eccb` |
| `owner_notifications/notifications_preferences/owner_notifications_preferences_url_config.ts` | `7435adeed87ad11ef515cf98ce0f6df122dcc592` |
| `owner_notifications/owner_notifications_url_config.ts` | `d606582431c5804b97bc8b09f416bb2a062c912d` |
| `owner_payroll/payroll_disbursements/config/owner_payroll_disbursements.url_config.ts` | `83e02ae35d264162b216472349a9c5b680d3eae2` |
| `owner_payroll/url_config.ts` | `84cf8a91b9eafbbfe702bd607bc3b593b0ca7bb1` |
| `owner_profile/owner_profile_url_config.ts` | `1da9b16743461e71cfe127d35bf8ad41a5d99401` |
| `owner_profile/profile_details/owner_profile_details_url_config.ts` | `e3c382782fbb68dc58c0621a09831eb50e392d7f` |
| `owner_properties/properties_buildings/config/owner_properties_buildings.url_config.ts` | `8ace246c0c92700daa2c3da27bc6d84df12a0d90` |
| `owner_properties/properties_directory/config/owner_properties_directory.url_config.ts` | `838a244b2dfa5b21edb368d7d118224692c5f1be` |
| `owner_properties/properties_floors/config/owner_properties_floors.url_config.ts` | `fe5fb33d25a64d289c91b617d90ee725d46f0010` |
| `owner_properties/properties_information/config/owner_properties_information.url_config.ts` | `5d8c998859ba3fd37a74495d901a619359f27dba` |
| `owner_properties/url_config.ts` | `c0582df3a33ab6e60956451f00b21461b9a77b9c` |
| `owner_reports/owner_reports_url_config.ts` | `3cccf55898c06ad5c00e86e44f9e63e560b758ba` |
| `owner_reports/reports_analytics/owner_reports_analytics_url_config.ts` | `6a805dc001a119c43bdf6fc0b45418e1ebe33498` |
| `owner_reports/reports_business_intelligence/owner_reports_business_intelligence_url_config.ts` | `9d393c312b86d49079e9f6a77265314eed640336` |
| `owner_reports/url_config.ts` | `bb6ad0f0dffd206851188acfab3639890e9d254d` |
| `owner_rooms/rooms_directory/config/owner_rooms_directory.url_config.ts` | `6d5b1dae16b2277424cf8b2ee10c1f2ee6c9f897` |
| `owner_rooms/url_config.ts` | `fe6a3767ed03f20a95419aa8247637e61a354a6b` |
| `owner_security_deposit/security_deposit_records/config/owner_security_deposit_records.url_config.ts` | `44eb559fc860c80c8c78bb32640448d8afed7433` |
| `owner_settings/owner_settings_url_config.ts` | `731069f5aed87b52ce9af2482bfbfb481cd8f54b` |
| `owner_settings/settings_configuration/owner_settings_configuration_url_config.ts` | `8fa4f6ceca0b334116fb2bc5ab1a646501a2fe72` |
| `owner_staff/staff_directory/config/owner_staff_directory.url_config.ts` | `8f016b54955971265a0b3d8cf46aeb51c00c11f5` |
| `owner_students/students_directory/config/owner_students_directory.url_config.ts` | `366f3a9f867ed8b2bad485699fb43918445fbc42` |
| `owner_students/url_config.ts` | `cb46cb74dcf2b58a77d3eb43110ae862599afd44` |
| `owner_subscription/subscription_plans/config/owner_subscription_plans.url_config.ts` | `f666d89bace82b48e6cb0e19f1f04ece32d6022a` |
| `owner_subscription/url_config.ts` | `e2667b2eb12147e58c0b7e3fdc46bff508b7ad21` |
| `owner_team/url_config.ts` | `46108057b54b73b6b6dbc91996636d8998feca5a` |
| `owner_url_config.ts` | `21409944f8448fe23742e2b9980f2d68b02978de` |
| `owner_vendors/vendors_directory/config/owner_vendors_directory.url_config.ts` | `a69cdc87f7b15f5cf2dfe8342e12683ee8c5353b` |
| `owner_visitors/visitors_register/config/owner_visitors_register.url_config.ts` | `67c7990eca398dcf8f9d9e089e7c868c4bc4abd5` |

## Commit scope

One added Markdown inventory path only, 1/18 physical paths. Require exact full before/after recursive tree diff (all existing entries and modes identical except ancestor tree objects), parent verification, inventory readback and remote branch HEAD verification. No new code, tests, route strings, redirects, rewrites, guards, providers or public imports.
