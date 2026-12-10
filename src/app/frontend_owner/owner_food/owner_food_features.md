# Owner Mess / Food — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S11A–S11E (Owner frontend source scope)

## Ownership

Mess / Food. Pure frontend domain with four independent planned leaf repair boundaries; backend aggregate contracts remain unverified.

## Existing sources

- `mess_food`
- `owner_food`

## Canonical frontend leaf capabilities

- `food_menu`
- `food_meals`
- `food_attendance`
- `food_wastage`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Canonical routes are authoritative; original public URLs retained as compatibility redirects.
- Source documentation reconciled; five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


## S10E1 — Kitchen stock ownership boundary
Kitchen item-stock UI is owned by `owner_inventory/inventory_items` in the current frontend source plan. The standalone `mess_food/stock` entry is a query-preserving redirect to the canonical kitchen-stock page. The mixed `mess_food/page.tsx` retains its default Menu tab, existing Kitchen Inventory tab selector and other business content; it mounts OwnerInventoryItemsKitchenInventoryPanel at the existing tab composition boundary. Do not copy that panel back into Food during its future migration. Preserve this composition at a route host, not as a sibling dependency in a Food business leaf. No verified shared backend aggregate or stock mutations; Food's menu, meals, attendance, wastage and feedback remain in their existing sources. Food domain migration remains planned.


## S11A1 — Sample Menu
Standalone sample empty page and mixed Menu cards/modal/state now owned by food_menu. Legacy mess_food/menu redirects to canonical sample route. Mixed route remains default Menu and mounts leaf hook/components at original boundaries; other tabs including canonical kitchen inventory unchanged. Original sample alert/no-op behavior preserved, no persistence invented. Stored Owner Food planner migration follows in S11A2. S11A1 ledger: 15 physical paths (12 added, 3 modified).


## S11A2 — Stored Menu Planner
Existing property-based Owner Food planner and browser-storage service relocated into canonical food_menu. The original /frontend_owner/owner_food route redirects to canonical planner; sample route and mixed default Menu composition unchanged. Owner-local type replaces Staff import; original storage key, fallback and write behavior retained. Old component files and role-wide OwnerFood service removed after targeted source reference inspection. No invented HTTP endpoint, backend contract, live synchronization or sample persistence. Domain-level route boundaries and role URL registration remain for subsequent closure. S11A2 ledger: 18 physical paths (10 added, 4 modified, 4 deleted). No runtime, build, backend, security or CI verification.


## S11A3 — Final Menu route reconciliation
Original planner route boundaries moved to food_menu; old unprefixed URL config removed. Existing registered /owner/food URL string (no corresponding route found in inspected tree) now redirects to canonical planner through Next config; role OWNER_URLS.FOOD consumes canonical route. Existing mixed Mess/Food sidebar and default Menu composition unchanged. All Menu feature/forbidden/theme documentation reconciled. Menu structural phase complete; Food domain layout, remaining meal/attendance/wastage/feedback ownership and final closure remain pending. No runtime, backend, security or CI qualification. Targeted legacy reference inspection only. S11A3 ledger: 13 physical paths (2 added, 8 modified, 3 deleted).


## S11B — Meals Tracking
- Canonical leaf: `food_meals`; original standalone static Meals Tracking empty-state presentation moved to OwnerFoodMealsMain, with thin page, URL map, query-forwarding route utility and feature/forbidden/theme documentation. Existing no-op New Record retained. No unused hooks, invented records, business state, persistence or endpoints.
- Legacy `mess_food/meals` remains a query-preserving compatibility redirect. Existing mixed Mess/Food host has no independent prepared-meal tab/workflow; static Meals Planned KPI retained in the host pending final composition closure. All other mixed content, stored/sample Menu leaves, attendance, wastage, feedback and canonical kitchen inventory ownership unchanged.
- Owner navigation remains the original mixed Mess/Food sidebar destination; canonical Meals view is not added to sidebar ahead of domain closure. No additional Meals Tracking implementation found in inspected Owner routing/service/dashboard/seed source scope; backend aggregate boundaries not verified.
- S11B ledger: 10 physical paths (7 added, 3 modified). Source structure only; no runtime, build, backend, security or CI work. Meal Attendance migration follows in S11C.


## S11C — Meal Attendance and opt-outs
- Canonical leaf: `food_attendance`; original standalone empty view, mixed four-record meal attendance table/search/legend, static attendance/opt-out KPIs and opt-out panel relocated. Original mixed page mounts leaf exports at exact existing boundaries, including opt-out panel beside complaints in Feedback. No changes to Menu, Meals Planned/Food Complaints KPI, feedback complaint content, Wastage or canonical kitchen inventory composition.
- Legacy `mess_food/attendance` remains query-preserving redirect to canonical standalone view. Populated tab remains distinct; no new route/tab or behavior invented. Original New Record/Edit Counts no-ops and uncontrolled non-filtering search retained. Static 82%, 12 and opt-out examples are not recomputed from table data.
- General Owner Attendance source and STAFF_ATTENDANCE service untouched; meal attendance has no consumed API or persistence. Local typed sample records and meal keys; no hooks/sibling business imports. Source evidence only, not verified backend aggregate.
- S11C ledger: 18 physical paths (14 added, 4 modified). No runtime, build, backend, security or CI work. Food Wastage migration follows in S11D.


## S11D — Food Wastage
- Canonical leaf: `food_wastage`; original mixed Food Wastage presentation relocated into Main, Header, Kpis and LogStatus with canonical page, URL map and feature/forbidden/theme docs. Original mixed host mounts Main at the same tab boundary. Canonical standalone route exposes the same existing UI, with no invented legacy alias.
- Original static 4.5 Kg total, ₹ 350 loss, 2.0 Kg savings and log-status message retained; Log Wastage remains no-op. No new data, calculations, persistence or API. No dependency on food_attendance opt-out records, no Cook-role source migration.
- Mixed host default Menu, existing selectors, other food views, Feedback, general attendance and kitchen inventory unchanged except replacing inline Wastage presentation with its leaf component. Targeted Owner reference inspection only; no verified backend aggregate.
- S11D ledger: 12 physical paths (9 added, 3 modified). Source structure only; no runtime/build, backend, security or CI work. Final domain layout, navigation, mixed host/remaining Feedback ownership and documentation closure follow in S11E.


## S11E1 — Remaining feedback and overview business ownership
Food category exists in complaints_tickets Oversight. Original static food complaint panel (two examples) and Food Complaints KPI (2) now owned by that leaf, separate from existing stored tickets; no contract or data merge inferred. Meals Planned card (4) now owned by food_menu as planning display, not prepared-meal data. Mixed host mounts these exports at original positions, preserving attendance KPIs and opt-out panel, Menu modal and tabs, kitchen stock and Wastage. All prior business source files unchanged. S11E1 ledger: 10 physical paths (3 added, 7 modified). Final composition and routing closure follow.


## S11E2 — Canonical route composition and domain shell
Pure domain layout/config/navigation/redirect utility added. Root preserves stored planner default; overview route group owns composition only and retains default Menu, original tab state, modal lifetime and grid/header/tab placement. Legacy mixed /frontend_owner/mess_food redirects to overview preserving query values. Sidebar retains original label/icon/order, targets overview and highlights all Food domain routes; role FOOD URL still targets stored planner via domain map. Domain navigation exposes overview, planner, sample Menu, Meals, Attendance, Wastage and cross-domain kitchen stock link. Existing /owner/food alias and legacy standalone redirects untouched. No leaf business code changed. S11E2 ledger: 18 physical paths (12 added, 6 modified). Final documentation reconciliation follows in S11E3.


## S11E3 — Final source ownership and documentation
- Pure root defaults to stored Menu Planner; overview is a separate routing/composition host at /frontend_owner/owner_food/overview. Original mixed default Menu, modal lifetime, five tabs, KPI order and feedback/opt-out arrangement preserved. Domain layout and navigation map expose overview, planner, sample, Meals, Attendance, Wastage and Inventory Kitchen Stock.
- Four autonomous Food leaves: food_menu (stored/sample menu, modal, planning KPI), food_meals (original standalone empty view), food_attendance (standalone and mixed attendance, opt-outs and two KPI cards), food_wastage (same standalone and tab presentation). Food Feedback sample/KPI remain complaints_tickets; kitchen item stock UI remains inventory_items. Overview is not a fifth business leaf. General Owner Attendance unchanged.
- All five original mess_food route files inspected and verified routing-only with query forwarding. Old owner_food root keeps planner default; /owner/food Next redirect unchanged. Domain owns legacy overview URL; remove redundant mixedHost property from Wastage map after targeted consumer inspection. No new route for feedback or invented data/API. Sidebar points to overview; role FOOD continues to point to planner.
- Final selected routing/host reference inspection: 19 files, including the five redirects, canonical overview, root, domain/leaf configs, sidebar, dashboard, Next config and proxy. Not exhaustive repository-wide. Installed Next package guide unavailable via repository connector; existing framework patterns followed. Original sample no-ops, static values, browser-store fallback and styling exceptions remain. No runtime/build, backend, security, CI, accessibility, standalone or release qualification.
- S11E3 ledger: 12 modified physical paths (documentation and URL ownership). S11E1 10 paths; S11E2 18; S11E3 12. Each independently bounded. Food structural phase complete in requested source scope.
