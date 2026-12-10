# Owner Food Meals — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (RBG-S11B, Owner source scope).

## Purpose and routes
Original Meals Tracking screen, intended to track daily meals prepared, is a standalone static empty-state sample. Canonical `/frontend_owner/owner_food/food_meals` mounts OwnerFoodMealsMain. The original `/frontend_owner/mess_food/meals` entry remains a routing-only redirect with unrelated and repeated query values forwarded.

## User flows and component ownership
- Open Meals Tracking: original heading, explanatory subtitle, New Record button and No Records Found message remain verbatim.
- New Record had no action handler; retain presentational behavior. No meal creation, prepared counts, records, mutation, filters, loading state or persistence existed in the legacy screen.
- Page -> OwnerFoodMealsMain, a single primary component with two cohesive static sections (heading/actions and empty state). No client directive, unused React hook imports, artificial hooks, business types, fixture constants or API service are required. URL map and routing utility are leaf-local.

## Business boundary
The approved domain plan identifies food_meals independently. The inspected mixed Mess/Food host has Menu, Meal Attendance, Kitchen Inventory, Wastage and Feedback tabs; no separate Meals Tracking tab or prepared-meal workflow. Meals Planned is an existing static overview KPI and is not evidence of prepared-meal records. It remains in the mixed host for domain composition reconciliation. Menu planning belongs to food_menu, attendance counts/opt-outs remain for food_attendance, wastage/feedback remain in their existing sources, kitchen stock remains owned by inventory_items. No sibling business dependencies introduced; the mixed host and all these source files unchanged.

## Dependencies, state and contract
React JSX, Next routing, Lucide icons and inherited Owner shell/theme only. No consumed HTTP endpoints; empty API map. No role permissions or backend/storage contracts inferred. Targeted branch inspection of Owner routing, mixed host, relevant service, seed and dashboard sources found no additional Meals Tracking business implementation; not an exhaustive repository-wide reference scan. Existing property amenity labels are not meal-preparation business data.

## Verification scope
Source structure and actual Git path count only. No runtime/build, backend integration, security, CI, standalone or visual qualification. Installed Next package guide unavailable through repository connector; existing project routing conventions followed. See _forbidden.md and _theme_contract.md.


## S11E3 — Final domain integration
Canonical standalone Meals Tracking and original redirect unchanged. Meals Planned KPI now belongs to food_menu (planning display), not prepared-meal tracking. Canonical overview has no separate Meals tab; domain layout links to standalone view. Source-only closure; runtime/backend qualification not performed.
