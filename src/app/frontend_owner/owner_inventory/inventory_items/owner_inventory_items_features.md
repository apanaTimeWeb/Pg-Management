# Owner Inventory Items — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (S10A, S10E1–S10E2, Owner source scope).

## Purpose and routes
Inventory item catalogue and low-stock subset of the same existing four fixture records. Canonical `/frontend_owner/owner_inventory/inventory_items` opens Items; `/frontend_owner/owner_inventory/inventory_items/low_stock` opens Low Stock. Each mounts OwnerInventoryItemsMain with a fixed view. Legacy `/frontend_owner/inventory/items` and `/frontend_owner/inventory/low_stock` redirect to respective canonical paths, retaining query values. Sidebar links use the canonical route map; Items uses exact active matching to avoid double highlighting Low Stock.

## User flows
1. Items shows all four original records; Low Stock selects the two existing Low Stock status records, not a newly calculated threshold.
2. Search case-insensitive name or ID, clear input to restore the view's records; unmatched search retains “No items found.”
3. Add Item, View and Edit retain existing presentational/no-op behavior; no new CRUD or persistence.

## Component tree and state
Page -> OwnerInventoryItemsMain -> Header + Filters + Table. useOwnerInventoryItems owns local search and derived rows; constants own the unchanged four fixtures; types own item and view shape. No Zustand, TanStack Query, HTTP, property filtering or browser storage existed here. No sibling business imports.

## API, permissions and dependencies
No consumed HTTP endpoints; empty API map, no invented backend contract. Existing Owner parent route shell and permissions remain authoritative. React, Next, Lucide, inherited styles only. See _forbidden.md and _theme_contract.md.

## Source migration notes and edge cases
Legacy pages were identical except component name/heading; their undeclared `title` guard is replaced with explicit route view, recovering intended Items vs Low Stock selection. Stable row IDs and numeric colSpan replace index keys/string span; markup/classes otherwise retained. No trimming or threshold recomputation; no search persistence; no invented action handlers. Stock In, Stock Out, Damage/Loss and mess stock outside S10A. Structural checks only; no runtime, API, standalone, security, theme or CI qualification.


## S10E1 — Kitchen stock source ownership
- Kitchen Stock standalone empty view is now `/frontend_owner/owner_inventory/inventory_items/kitchen_stock` -> OwnerInventoryItemsKitchenStockMain. Legacy `/frontend_owner/mess_food/stock` redirects there preserving query values. Original heading, New Record control and No Records Found message retained.
- The separate Kitchen Inventory tab in `/frontend_owner/mess_food` mounts OwnerInventoryItemsKitchenInventoryPanel at the existing local tab boundary. The original three rows (Aashirvaad Atta, Toor Dal and Amul Butter), quantities, reorder levels, status badges, Add Stock control and surrounding layout are retained verbatim. The two views are intentionally distinct; do not combine the empty standalone view and populated static tab.
- No stock actions were wired, no state or backend contract is inferred; kitchen UI belongs to inventory_items as an existing item-stock presentation rather than a new autonomous backend aggregate. No sibling business dependencies are introduced into Inventory. The pre-existing mixed Food route is a documented temporary routing/composition host consumer of the panel; its other tabs and state remain untouched until Food migration. All original Items/Low Stock business files unchanged.


## S10E2 — Final domain routing contract
The pure owner_inventory root redirects to Items. Domain layout and sidebar consume centralized domain navigation and leaf URL maps; leaf business implementation remains independent. Items and Low Stock retain distinct active matching; standalone Kitchen Stock highlights Items and has a separate domain layout link. The Food mixed route continues to mount the canonical kitchen panel. No new business dependency, API or state; source-only closure, not runtime or delivery qualification.


## S11E3 — Food overview host reconciliation
The former mixed /frontend_owner/mess_food page is now a query-preserving redirect to /frontend_owner/owner_food/overview. The canonical Food overview route-only host mounts OwnerInventoryItemsKitchenInventoryPanel at the same original tab boundary. Standalone Kitchen Stock alias and canonical Inventory route unchanged. No Inventory business source or storage contract changes.

## RBG-S21C — Legacy shared demo-seed fixture ownership
` owner_inventory_items_mocks/fixtures/OwnerInventoryItemsSeedFixtures.ts ` contains the original `spg_inventory` browser demo seed records as a fresh factory `createOwnerInventoryItemsSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original collection position and retains the existing storage write. This is separate from feature-local UI samples, API/MSW contracts and live data; no new UI wiring or business behavior. The original record expressions, IDs, field values and date calculations are retained. Source-only; no runtime qualification.
