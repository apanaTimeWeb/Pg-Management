# Food Execution — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Existing mixed sample screen only: daily count/meal selection, menu preview and food complaint local review. Inactive property menu reader retained. No attendance, count persistence, menu writes or cook messaging invented. Food complaint independent ownership remains a candidate; not merged with stored general complaints. Existing local state lifetime retained.

## 2. Screen Inventory & Component Responsibility Map

- `manager_food_execution_types/ManagerFoodExecutionTypes.ts`
- `manager_food_execution_mocks/manager_food_execution_fixtures/manager_food_execution.fixtures.ts`
- `manager_food_execution_components/ManagerFoodExecutionHeader.tsx`
- `manager_food_execution_components/ManagerFoodExecutionTabs.tsx`
- `manager_food_execution_components/ManagerFoodExecutionDailyCounts.tsx`
- `manager_food_execution_components/ManagerFoodExecutionMenu.tsx`
- `manager_food_execution_components/ManagerFoodExecutionComplaints.tsx`
- `manager_food_execution_components/ManagerFoodExecutionComplaintModal.tsx`
- `manager_food_execution_components/ManagerFoodExecutionMain.tsx`
- `manager_food_execution_components/manager_food_execution_views/ManagerFoodExecutionWeeklySchedule.tsx`
- `manager_food_execution_components/manager_food_execution_views/ManagerFoodExecutionEmptyState.tsx`
- `manager_food_execution_hooks/useManagerFoodExecutionMenu.ts`
- `manager_food_execution_types/ManagerFoodExecutionMenuTypes.ts`
- `page.tsx`
- `error.tsx`
- `loading.tsx`
- `manager_food_execution_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_food/food_execution; default daily tab and Lunch selection unchanged. Legacy role and short URLs redirect with queries; old view query values remain unconsumed by original UI. Existing in-page tabs and modal visibility retained.

## 4. API Contract & UI Data Requirements

Active screen does not call service. Inactive hook calls api.food.getByProperty(selectedPropertyId), sourced from OwnerFood import; existing StaffFood FoodMenu type dependency retained. Weekly reader JSON.parse fallback and monthEndSpecial unchanged. ManagerMeals has Breakfast/Lunch/Dinner (no Snacks), uses MEAL_STATUS and BROADCASTS; dashboard consumes ready/announce. No coupling introduced.

## 5. Query Key Registry & Server State

Existing local React state; no server query registry.

## 6. Mutation Inventory & Lifecycle Operations

Existing local complaint state transitions Review Pending / Sent to Cook / Resolved, modal close and selected record behavior unchanged. No persisted notes or delivery. Menu edit, special/cancel, scanner, message cook are disconnected. No new writes.

## 7. Permissions and Role Rules

Existing role shell; inactive property context. Active mock screen is not an authoritative property-scoped backend workflow.

## 8. State Ownership & Architecture Flow

Main retains original state, icon selection and handlers. Header, tabs, daily count, menu, complaint table and modal extracted. Original TODAY_MENU and COMPLAINTS expressions moved to fixtures. Counts 125,15,5,115 retained verbatim; no recomputation.

## 9. Offline, Loading, Empty, and Error States

Existing route error/loading moved; inactive empty view retained. Runtime audit not performed.

## 10. Security and PII Rules (Data Masking & Guards)

No new storage, logs, PII processing or permissions. Existing sample student names and room numbers retained; real authorization unverified.

## 11. Accessibility Requirements (A11y)

Original markup preserved; keyboard, focus, contrast, responsive and motion audit pending.

## 12. Background Tasks & Realtime Events

No verified realtime or scanner contract. Dashboard meal announcement remains unchanged.

## 13. Feature Flags & Tenant Settings

No new flags; approval tooltip remains original disconnected text.

## 14. Cache Invalidation & Consistency

Original state updates, no server cache changes.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 52ff5e746e17; revert batch to roll back; no data migration. Preserve mixed tab state across switches.

## 16. Test Coverage Map & Quality Gates

Static source reconstruction, import and tree comparison; build, lint, tests and runtime not executed.

## 17. Architecture Exceptions (ADRs)

Retained mixed sample composition and Staff/Owner menu dependencies are gaps, not approved waivers. Independent food complaint separation requires a safe composition boundary; no new sibling business import added.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: attendance scanner, live counts, menu mutation/approval, cook communication, complaint persistence/notes, URL-driven tab state, backend permissions. Inactive menu reader not activated. ManagerMeals/StaffMeals overlap retained outside scope.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical category folders and route; full rule compliance and delivery freeze NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original sample fixture and inactive read path retained; no invented MSW or standalone harness.

## 21. Module Portability & Host Integration Guide

Requires existing manager shell, selected property context, StaffFood type and legacy ManagerApi/OwnerFood. Portability unverified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; 8/8 portability NOT_VERIFIED.

## Retained dependency blocker — verified against both Git trees

ManagerApi.ts imports `@/app/frontend_owner/owner_lib/owner_api/OwnerFood`, but `OwnerFood.ts` is absent in both baseline and candidate trees. The Owner menu service now exists at `src/app/frontend_owner/owner_food/food_menu/owner_food_menu_api/OwnerFoodMenuApi.ts`. This is a pre-existing unresolved transitive import; no alias, replacement contract, or cross-role service repair is introduced. The active sample screen has no service call. The inactive weekly menu reader and shared ManagerApi dependency are retained unchanged in behavior. Full repository consumer closure and typecheck/build remain unverified.


## E.02b.1 current service location

ManagerMeals now resides at `manager_dashboard/dashboard_overview/api/ManagerMeals.ts`, because the pinned source graph and method review identify Dashboard Overview as its only direct method caller. Existing Food hook still uses `api.food.getByProperty`; no Food source import or activation changed. StaffMeals remains separate. The shared storage contract is not a new feature import or certification of global business logic.

## Major Batch 2 — historical service import repair
ManagerApi imports the renamed Owner menu service as foodApi, preserving the food aggregate property and single service object. Historical migration b1ac8dd141564d096ffbefa1dfb25db0a8646fed; exact runtime method bodies verified against original blob c966876b440174e3af0790482ffabac9c0b533ee. No Owner file changed; cross-role dependency remains.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 17; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_staff/staff_lib/staff_api/StaffFood.ts.
- Remaining suppression candidates: 0; UI token candidates: 9.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
