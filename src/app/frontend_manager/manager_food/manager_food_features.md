# Manager Food features

Existing mixed sample screen is retained under food_execution. Menu preview and count display share original sample menu. No independent implemented scanner/count write workflow. Local food complaint state has independent lifecycle candidate; separation deferred to preserve mixed host state and avoid cross-feature business imports. Inactive stored weekly menu reader retained without route activation. Dashboard meal announcements and shared services unchanged. Full compliance NOT_VERIFIED.

## Retained dependency blocker — verified against both Git trees

ManagerApi.ts imports `@/app/frontend_owner/owner_lib/owner_api/OwnerFood`, but `OwnerFood.ts` is absent in both baseline and candidate trees. The Owner menu service now exists at `src/app/frontend_owner/owner_food/food_menu/owner_food_menu_api/OwnerFoodMenuApi.ts`. This is a pre-existing unresolved transitive import; no alias, replacement contract, or cross-role service repair is introduced. The active sample screen has no service call. The inactive weekly menu reader and shared ManagerApi dependency are retained unchanged in behavior. Full repository consumer closure and typecheck/build remain unverified.
