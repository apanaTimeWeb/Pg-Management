# Owner Food Menu — Feature Map

**Status:** IN_PROGRESS — S11A1 sample source migration complete; stored planner pending S11A2.

## Purpose and routes
Three existing menu presentations remain distinct. Standalone sample empty page at /frontend_owner/owner_food/food_menu/sample; /frontend_owner/mess_food/menu redirects there preserving query parameters. Mixed /frontend_owner/mess_food defaults to Menu and mounts leaf SamplePanel, SampleModal and sample hook at the original composition boundary. The existing /frontend_owner/owner_food stored planner is untouched in S11A1.

## User flows and state
- Standalone Food Menu shows No Records Found and original no-op New Record button.
- Mixed Menu shows original Monday/Tuesday meals, including snacks. Daily/Weekly/Monthly and card Edit controls remain no-op.
- Create Menu opens modal from the mixed header regardless of active tab. Meal type radio selection persists across close/reopen; date/items are uncontrolled. Cancel/X close; Publish invokes the original alert and closes, without persistence or actual student-app publication. Default tab, all other tab content and canonical kitchen panel unchanged.
- useOwnerFoodMenuSample owns modal and form state, mounted at mixed route host. Constants own original sample rows and meal types. SampleMain, SamplePanel and SampleModal own their respective presentations; no sibling business imports.

## Dependencies and contract
React, Next, Lucide, inherited Owner shell/theme. No HTTP endpoint, permission change or new persistence. Existing mixed route host composition is temporary and will be finalized during Food closure. No runtime, backend, security, CI, standalone or visual verification. See _forbidden.md and _theme_contract.md.
