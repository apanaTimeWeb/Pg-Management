# Owner Food Wastage — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (RBG-S11D, Owner source scope).

## Purpose and routes
Preserves the original Daily Food Wastage Log presentation from the mixed Mess/Food Food Wastage tab. The existing /frontend_owner/mess_food route and default Menu remain unchanged; selecting Food Wastage mounts OwnerFoodWastageMain at the original tab boundary. Canonical /frontend_owner/owner_food/food_wastage exposes exactly the same presentation as a standalone route for domain navigation. There was no separate legacy Owner wastage route, so no invented legacy alias or query-based tab switch. Final domain navigation is deferred to S11E.

## User flows and state
- Food Wastage displays original title, Log Wastage button, three KPI cards and original Wastage Logging System Active message. Log Wastage has no handler; the message does not prove logging is operational.
- Original sample values remain static: Total Wastage Today 4.5 Kg, Estimated Loss ₹ 350, Saved from Opt-outs 2.0 Kg. No calculation, new records, loss conversion, opt-out aggregation or persistence introduced. The savings card does not consume food_attendance records or service.
- Main composes Header, Kpis and LogStatus; all JSX/classes preserved in the extracted sections. No hooks, business types, fixture model, API service or client directive needed for static presentation. The mixed host owns its existing active-tab state. No sibling or cross-role business imports.

## Contract, dependencies and ownership
React JSX, Next route entry, Lucide and inherited Owner shell/theme only. Empty HTTP API map; no consumed storage contract or permission changes. Targeted inspection of Owner service, seed, dashboard, navigation and attendance sources found no additional Owner wastage implementation. Cook-role wastage route exists separately and is not an Owner source or changed here. Meal Attendance opt-outs and warning remain owned by food_attendance; general Owner Attendance unchanged. Sample/stored Menu, Meals, feedback and canonical kitchen inventory remain unchanged.

## Verification scope
Source-only structure, extraction and actual Git path count; not an exhaustive repository-wide reference scan. Installed Next package guide unavailable via repository connector; existing project route conventions followed. No runtime/build, backend integration, security, CI, standalone, theme or visual qualification. See _forbidden.md and _theme_contract.md.


## S11E3 — Final domain integration
Canonical standalone Wastage and overview tab consume the same Main. The legacy mixed path is now owned by domain URL config and redirects to canonical overview. No independent legacy Wastage route or new logging behavior. Source-only closure; runtime/backend qualification not performed.
