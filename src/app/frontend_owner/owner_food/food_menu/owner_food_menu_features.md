# Owner Food Menu — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE — S11A1–S11A3 Menu source scope.

## Purpose and routes
Three existing menu presentations remain distinct. Standalone sample empty page at /frontend_owner/owner_food/food_menu/sample; /frontend_owner/mess_food/menu redirects there preserving query parameters. Mixed /frontend_owner/mess_food defaults to Menu and mounts leaf SamplePanel, SampleModal and sample hook at the original composition boundary. Stored planner canonical /frontend_owner/owner_food/food_menu; original /frontend_owner/owner_food redirects to it preserving query values.

## User flows and state
- Standalone Food Menu shows No Records Found and original no-op New Record button.
- Mixed Menu shows original Monday/Tuesday meals, including snacks. Daily/Weekly/Monthly and card Edit controls remain no-op.
- Create Menu opens modal from the mixed header regardless of active tab. Meal type radio selection persists across close/reopen; date/items are uncontrolled. Cancel/X close; Publish invokes the original alert and closes, without persistence or actual student-app publication. Default tab, all other tab content and canonical kitchen panel unchanged.
- useOwnerFoodMenuSample owns modal and form state, mounted at mixed route host. Constants own original sample rows and meal types. SampleMain, SamplePanel and SampleModal own their respective presentations; no sibling business imports.

## Dependencies and contract
React, Next, Lucide, inherited Owner shell/theme. No HTTP endpoint, permission change or new persistence. Existing mixed route host composition is temporary and will be finalized during Food closure. No runtime, backend, security, CI, standalone or visual verification. See _forbidden.md and _theme_contract.md.


## S11A2 — Stored property-based planner
- Canonical Page -> OwnerFoodMenuMain -> Header, Insights, Form/ReadView and existing loading/no-property/empty/success states. useOwnerFoodMenu owns session/property selection, local menu, loading/saving/edit state, JSON parsing, dummy fill, meal/month-end updates, save and cancel. Owner-local types replace the Staff type import; global BaseEntity remains infrastructure. Weekday list and original default/dummy menu moved to constants.
- Existing Owner service relocated verbatim in behavior into leaf OwnerFoodMenuApi: db.getAll(STORAGE_KEYS.MENUS), exact property match, original truthy fallback containing dailyMenu; save merges existing record or inserts original payload with timestamps. No soft-delete filter, ID generation or HTTP added. Storage key remains spg_menus. These are pre-existing semantics, not a verified backend contract.
- All property selection still selects first property when present; no-property message, original loading, edit/cancel behavior, 1500ms success-to-read transition and console error handling retained. JSON parsing retains original fallback for invalid/empty day text and no additional normalization. Existing truthy fallback may make No Menu Found unreachable; no behavior repair in scope.
- Kitchen Insights numbers/staff and notice remain static text, not calculated or verified synchronization. No new network, publication or role permissions. Original route loading/error boundary relocated into food_menu in S11A3.
- The two sample presentations and mixed route composition remain separate and unchanged. Existing meals, attendance, wastage, feedback and Inventory kitchen stock outside this batch. Source checks only; no build/runtime/backend/security/CI qualification.


## S11A3 — Route ownership and final Menu contract
- Canonical stored planner: /frontend_owner/owner_food/food_menu. Canonical standalone sample: /frontend_owner/owner_food/food_menu/sample. Both inherit the relocated original route loading and error/retry UI. Legacy root and sample entry redirect with query forwarding; /owner/food was a pre-existing registered URL string without a matching route in the inspected tree and is now an explicit non-permanent compatibility redirect in Next config. OWNER_URLS.FOOD points to the canonical stored planner. Old unprefixed URL config removed after targeted reference inspection.
- Original mixed /frontend_owner/mess_food remains default Menu, with the original sidebar link and header/modal/tab behavior. The host consumes only leaf exports at its existing composition boundaries and keeps meal attendance, wastage, feedback and the Inventory kitchen panel unchanged.
- No HTTP endpoint; role-local browser-storage service and global db/keys infrastructure retained. Staff and other roles unchanged; no cross-role business type imports. Shared storage behavior is not verified live.
- Source-only verification: S11A1 12 inspected local imports resolved; S11A2 22 and 8 source preservation checks. Installed Next package guide unavailable via repository connector; existing project conventions followed. Reference inspection targeted, not exhaustive across all repository files. No runtime, build, backend, security, CI, visual or standalone qualification.


### S11E1 — Meals Planned overview
OwnerFoodMenuPlannedKpi owns the original static Meals Planned card (4). It is planning presentation, not prepared-meal tracking or calculated data. The mixed host mounts it at the original grid position; stored planner and sample behavior unchanged.


## S11E3 — Final domain integration
Original sample and stored planner routes and implementation unchanged. Canonical overview /frontend_owner/owner_food/overview mounts sample panel, modal, hook and planning KPI; legacy mixed entry redirects there. Domain root and role FOOD still point to stored planner. No new state or business dependency. Source-only closure; runtime/backend qualification not performed.
