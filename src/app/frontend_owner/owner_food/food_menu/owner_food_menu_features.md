# Owner Food Menu — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE — S11A1–S11A2 sample and stored planner source migration.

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
- Kitchen Insights numbers/staff and notice remain static text, not calculated or verified synchronization. No new network, publication or role permissions. Original route loading/error boundary remains at owner_food until routing ownership reconciliation.
- The two sample presentations and mixed route composition remain separate and unchanged. Existing meals, attendance, wastage, feedback and Inventory kitchen stock outside this batch. Source checks only; no build/runtime/backend/security/CI qualification.
