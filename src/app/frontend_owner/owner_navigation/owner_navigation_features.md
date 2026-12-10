# Owner Role navigation (infrastructure) — Domain Map

**Migration status:** PARTIAL — S19A sidebar and S19B headers relocated; canonical role host closure pending.

## Ownership

Role navigation (infrastructure). Role infrastructure, not counted as a business sidebar domain.

## Existing sources

- `owner_components/OwnerLayout.tsx`
- `OwnerPropertyContext.tsx`
- `OwnerI18n.tsx`
- `owner_url_config.ts`

## Candidate autonomous capabilities

- `Role navigation per Rule 0A.4`
- `host ownership verification pending`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S08C — Complaint navigation contract adoption
OwnerLayout imports OWNER_COMPLAINTS_TICKETS_ROUTES and resolveOwnerComplaintsTicketsView from the leaf URL configuration and its route-only utilities respectively. Three existing complaint sidebar items target canonical query views; existing Maintenance link and other groups unchanged. Query-aware active matching scoped to complaint group via Suspense-wrapped child. Domain tabs expose the existing Oversight view as well. Dashboard quick action/config consume canonical route contract. No navigation infrastructure relocation or runtime claims; role-wide navigation ownership remains planned.

S08C naming follow-up: canonical URL config is now `owner_complaints_tickets_url_config.ts`; query resolution comes from `OwnerComplaintsTicketsRouteUtilities.ts`. No business dependency added.

## S09D — Maintenance navigation integration
OwnerLayout Maintenance item now consumes OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample; its prior sample destination semantics are unchanged. The existing complaint/maintenance sidebar group highlights canonical maintenance domain paths as Maintenance. Complaint log is an independent canonical complaints_tickets ?view=log link from the domain layouts and is not a new sidebar item. Role OWNER_URLS.MAINTENANCE uses OWNER_MAINTENANCE_ROUTES.management; old /owner/maintenance is a compatibility redirect. Old complaints_maintenance/maintenance redirects to the fixed sample view. The original mixed screen lives at owner_maintenance/management, a route-only composition host. No other sidebar group relocation; role-wide navigation migration remains planned. No runtime/CI/backend/security qualification.


## S10A–S10B — Inventory item and Stock In navigation
Items and Low Stock consume OWNER_INVENTORY_ITEMS_ROUTES.page and .lowStock; Items uses exact matching to avoid simultaneous highlighting of its nested Low Stock route. Stock In consumes OWNER_INVENTORY_STOCK_IN_ROUTES.page and retains ordinary pathname matching. Inventory group expansion and remaining Stock Out / Damage-Loss links unchanged. All three migrated legacy links remain query-preserving redirects. This reconciles the S10A deferred navigation documentation without relocating role-wide infrastructure. No runtime qualification.


## S10C — Stock Out navigation
Stock Out consumes OWNER_INVENTORY_STOCK_OUT_ROUTES.page and retains ordinary pathname matching. Its legacy link is a query-preserving redirect. Items, Low Stock, Stock In and Damage/Loss navigation and inventory group expansion remain unchanged. No role-wide infrastructure relocation or runtime qualification.


## S10D — Damage / Loss navigation
Damage / Loss consumes OWNER_INVENTORY_DAMAGE_LOSS_ROUTES.page and retains ordinary pathname matching. Its legacy link is a query-preserving redirect. All five existing Inventory sidebar links now target canonical leaves; prior routes, labels, Items exact matching and group expansion remain unchanged. Domain-level navigation configuration and final closure remain pending. No role-wide infrastructure relocation or runtime qualification.


## S10E — Final Inventory navigation contract
OwnerLayout now consumes OWNER_INVENTORY_SIDEBAR_LINKS from the domain's prefixed navigation constants and OWNER_INVENTORY_ROUTES for active matching. The five original sidebar destinations, order, labels and expansion behavior are retained. Low Stock remains distinct from Items; the canonical standalone Kitchen Stock route highlights Items and is exposed as a sixth link in the domain layout only. OWNER_URLS.INVENTORY points to the new domain root, which redirects to Items. Six old Inventory/Kitchen Stock paths are routing-only compatibility entries. The Mess/Food sidebar continues to point to its original mixed host and keeps the Kitchen Inventory tab composition. No other role-wide infrastructure relocation or runtime qualification.


## S11A — Menu route contract
Existing Mess/Food sidebar continues to point to /frontend_owner/mess_food (original mixed host, Menu default). OWNER_URLS.FOOD now resolves to canonical /frontend_owner/owner_food/food_menu; previous registered /owner/food string is a compatibility redirect, and old /frontend_owner/owner_food root redirects to canonical planner. Legacy mess_food/menu redirects to standalone sample. Kitchen Inventory remains owned by Inventory Items and mounted at the existing mixed route boundary. No sidebar relocation or runtime qualification.


## S11B — Meals route contract
Standalone `/frontend_owner/mess_food/meals` is a query-preserving redirect to OWNER_FOOD_MEALS_ROUTES.page (`/frontend_owner/owner_food/food_meals`). Existing Mess/Food sidebar destination and mixed default Menu remain unchanged; no sidebar item or tab invented. Canonical domain navigation reconciliation deferred to Food final closure.


## S11C — Meal Attendance route and composition
Standalone `/frontend_owner/mess_food/attendance` is a query-preserving redirect to OWNER_FOOD_ATTENDANCE_ROUTES.page (`/frontend_owner/owner_food/food_attendance`). Mixed Mess/Food sidebar, default Menu and original Meal Attendance/Feedback tab selectors unchanged; populated attendance panel, opt-out panel and two overview cards now mount canonical food_attendance exports. General Owner Attendance routes/sidebar unaffected. Final domain navigation reconciliation deferred to Food closure.


## S11D — Food Wastage route and composition
Existing /frontend_owner/mess_food sidebar destination, default Menu and Food Wastage tab selector remain unchanged. The Wastage tab mounts OwnerFoodWastageMain from its canonical leaf; OWNER_FOOD_WASTAGE_ROUTES.page (/frontend_owner/owner_food/food_wastage) exposes that same existing presentation for future domain navigation. No separate legacy Owner wastage route or new sidebar item invented. Final domain navigation reconciliation deferred to S11E.


## S11E2 — Canonical Food navigation
Mess / Food sidebar label/icon/order retained, canonical overview href, active for domain descendants. Legacy mixed route redirects to overview; domain root and role FOOD still select stored planner. Domain layout consumes centralized route links; original mixed tab selectors and local Menu default unchanged. Kitchen Stock link points to Inventory leaf; Feedback and opt-outs remain composed in overview. Existing standalone aliases retained.


## S11E3 — Food final closure
Canonical domain links, sidebar overview target, planner default and all five original mess_food redirects verified in source; /owner/food alias unchanged. Legacy overview URL belongs to domain config rather than Wastage. General Attendance, Complaints and Inventory navigation unchanged. Source-only; no exhaustive repository-wide reference scan or runtime qualification.


## S12A — Notices route contract
Notices sidebar and Dashboard action consume OWNER_NOTICES_ROUTES.sample, preserving the original sample wizard destination. Canonical stored view remains domain root default and role NOTICES destination. Existing registered /owner/notices string now has explicit stored-view redirect. Original frontend_owner sample/stored entries remain redirects. Domain layout links both; Notification Inbox and Preferences navigation unchanged.


## S13B — Documents route contract
Documents sidebar retains its label, icon and order and now consumes OWNER_DOCUMENTS_ROUTES.directory. Active matching includes the canonical domain root and descendants. OWNER_URLS.DOCUMENTS references the same canonical leaf; no prior role-level Documents URL was registered. Domain root redirects to the directory with all query values, and /frontend_owner/documents remains the S13A query-preserving compatibility entry. Single-leaf domain layout adds no visual navigation, preserving original screen composition. Student, Admissions and Properties navigation unchanged. Source-only, targeted reference verification.


## S14A2 — Reports Analytics route contract
Existing Reports & Analytics sidebar still points to the sample leaf. Dashboard Reports action now uses its identical canonical destination rather than the existing redirect. Next config keeps /frontend_owner/reports redirect and permanent:false via the leaf route constants. Domain layout keeps both existing links; BI root default and Accounting Financial Reports remain unchanged. Canonical Analytics config file renamed, no backend endpoints. Source-only, targeted consumer inspection.


## S14C — Reports domain navigation closure
Reports & Analytics sidebar and Dashboard Reports action retain the Analytics destination through OWNER_REPORTS_ROUTES.analytics. Sidebar now highlights both canonical leaf routes and the domain root. Domain layout preserves both link labels/order/classes; root defaults to BI and forwards repeated/unrelated queries. Existing /frontend_owner/reports redirect preserved; previously registered /owner/reports string now has explicit BI redirect, matching the domain default. OWNER_URLS.REPORTS targets canonical BI; historical OWNER_REPORTS_URL retains the legacy string via compatibility export. Accounting Financial Reports route unchanged. Targeted source inspection only; no runtime qualification.


## S15A2 — Audit Logs route contract
Activity / Audit sidebar and existing domain root retain the canonical Audit Logs destination via the renamed leaf config. Dashboard View All Audit Logs action now points to the same existing canonical leaf instead of its legacy redirect. Next config preserves /frontend_owner/activity_audit and permanent:false using the leaf constants. Domain-level navigation and query-preserving root closure deferred to S15B. No role alias or new business route invented. Source-only targeted consumer inspection.


## S15B — Audit domain navigation closure
Activity / Audit sidebar, Dashboard View All Audit Logs action and role OWNER_URLS.AUDIT resolve the existing canonical Audit Logs leaf via OWNER_AUDIT_ROUTES. Sidebar active matching includes the domain root and descendants. Single-leaf layout remains pass-through; no tabs or duplicate navigation added. Domain root forwards repeated/unrelated query values and legacy /frontend_owner/activity_audit redirect keeps permanent:false. No /owner/audit alias or additional business route introduced. Targeted source inspection only.


## S16A2 — Profile Details route contract
Existing sidebar and mobile/desktop profile menu links keep identical destinations via canonical OWNER_PROFILE_DETAILS_URLS (page, personal, security, sessions). Legacy /frontend_owner/my_profile Next redirect remains permanent:false. Canonical leaf validates single-string tab query and keys Main to initialTab; existing local clicks remain local. Role logout and first-login flows unchanged. Domain root remains default profile redirect; query forwarding and domain composition deferred to S16B. No new aliases. Targeted source-only inspection.


## S16B — Profile domain navigation closure
My Profile sidebar and both mobile/desktop profile menus retain all eight existing destinations through OWNER_PROFILE_ROUTES: three page links including sidebar, two personal links, two security links and one sessions link. Sidebar active matching includes the domain root and descendants. OWNER_URLS.PROFILE registers the existing canonical leaf. Single-leaf layout remains pass-through, root forwards repeated/unrelated query values, and /frontend_owner/my_profile keeps the existing permanent:false redirect. Leaf tab validation/keyed remount unchanged; no new alias, query interpretation or business behavior. Role logout and forced-password modal unchanged. Targeted source-only inspection.


## S17A2 — Notification Inbox route contract
Existing Notifications sidebar, domain default redirect and Inbox domain navigation link retain the canonical Inbox route via renamed leaf configuration. Next legacy /frontend_owner/notifications redirect keeps permanent:false and the same destination. Channels Setup route/layout and unwired role header bell remain unchanged. Domain composition, query-forwarding and active-state closure deferred to S17C. No new public route or notification business behavior. Targeted source-only inspection.

## S17C — Notification navigation closure
Owner sidebar imports OWNER_NOTIFICATIONS_ROUTES, keeps Inbox as destination, and recognizes domain root and both leaf routes as active. Extracted OwnerNavigationNotificationBell owns original desktop header button and static red dot with unchanged styling; remains inert, no link, click handler, unread count or service. Legacy Next redirect uses domain URL composition. Existing role layout size/theme debt outside notification scope remains open. Source-only.

## S18C — PG Settings navigation closure
Sidebar consumes OWNER_SETTINGS_ROUTES.sample, preserving the original sample destination; active matching includes domain root and both canonical views. OWNER_URLS.SETTINGS resolves operational canonical route, with existing registered /owner/settings string now explicitly redirected to the same operational view. Legacy sample alias unchanged. Domain layout adds no UI/navigation; shared ancestor loading/error files unchanged. Existing role shell size/theme debt outside this batch. Source-only targeted inspection.

## S19A — Sidebar structural migration
- Baseline 098bb9d69371b1749b1e123ab41b7533e5452cea. Original 25-entry sidebar registry extracted to OwnerNavigationSidebarConstants; typed links/groups preserve route and icon references. OwnerNavigationSidebar owns original backdrop, brand header and map; OwnerNavigationItem owns expansion and first-child push; OwnerNavigationGroup renders nested children. OwnerNavigationActiveState preserves original parent and child matching (including domain descendants, Maintenance/Inventory special cases). OwnerNavigationComplaintItem preserves sole query reader, existing resolver and original Suspense fallback. No new navigation item, label, route, permission, visibility rule or query behavior.
- Original role host retains mobile open state, mobile/desktop headers, session, property selector, logout, notification bell, profile menus, password modal and i18n hook. Role layout/provider order and auth untouched. Existing query-bearing child links outside Complaint remain pathname-only, intentionally not corrected. Existing Dashboard legacy destination retained. Direct sidebar URL config imports and role route registry/Next aliases inspected, no domain config or route mutation. No exhaustive reference audit or indirect config audit claimed.
- Source-only; installed Next docs unavailable through connector; existing framework conventions retained. No runtime/build/backend/security/CI or full qualification. Header/host decomposition deferred to S19B.

## S19B — Mobile and desktop headers
- Baseline 33291bfb9545ae6742522d6921a2eefbaf367b64. MobileHeader and DesktopHeader compose original responsive wrappers. MobileProfileMenu and DesktopProfileMenu preserve distinct markup, avatar casing, fallback strings, three/four route links, overlay and logout behavior. HeaderActions owns existing bell, inert Messages and Quick Add, separator and ThemeToggle; GlobalSearch preserves original uncontrolled input; PropertySelector uses existing property context values and callbacks supplied by host. HeaderTypes describes presentation only. No new constants/state/hooks necessary: existing canonical profile routes and single shared host state retained.
- OwnerLayout retains session read, property context, i18n read, mobile open state, shared profile open state, property menu state, logout confirmation and forced password state in original order. Provider stack, shared ThemeToggle/LogoutModal, password modal, notification bell and authentication sources unchanged. Mobile and desktop controls remain mounted as before via responsive CSS; no new wrappers in extracted fragments. No search handlers, notifications or property operations added. Existing profile links and fallback labels/classes retained; test IDs added to moved interactive elements only.
- S19A sidebar source, resolver and registry unchanged. Installed Next docs unavailable through connector; established client component patterns used. Source-only verification, runtime/build/backend/security/CI excluded. Canonical role host ownership and documentation closure deferred to S19C.
