# Owner Inventory Stock Out — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (RBG-S10C, Owner source scope).

## Purpose and routes
Preserves the existing Inventory: Stock Out sample list of asset and consumable stock. Canonical `/frontend_owner/owner_inventory/inventory_stock_out` mounts OwnerInventoryStockOutMain. Legacy `/frontend_owner/inventory/stock_out` redirects to the canonical page, preserving unrelated and repeated query parameters. The Owner sidebar consumes the canonical route map; existing pathname matching covers the new route.

## User flows
1. Open Stock Out to see the four original item records in their original order, including low-stock records.
2. Enter a case-insensitive name or ID search; clear search to see all four records again. Unmatched search displays “No items found.”
3. Add Item, View and Edit remain the original presentational controls without action handlers. The legacy screen did not implement outbound transactions, stock deductions, issue quantities, mutations or persistence; none are introduced here.

## Component responsibility and state
Page -> OwnerInventoryStockOutMain -> Header + Filters + Table. Header retains heading and Add Item; Filters renders controlled search; Table renders item ID/name, category, quantity, status badge, controls and empty state. useOwnerInventoryStockOut owns React local search and filtered rows. Types and original fixture constants are leaf-local. No TanStack Query, Zustand, property filtering or browser storage.

## API contract, permissions and dependencies
No consumed HTTP endpoints; empty API map. No backend contract is inferred from the label Stock Out. Existing Owner parent shell and permissions unchanged. React, Next, Lucide and inherited application styling only. No sibling business imports; independent local fixture/components intentionally retained under the approved autonomous leaf plan rather than coupling to inventory_items or inventory_stock_in. The plan does not establish a distinct backend aggregate.

## Edge cases and source migration notes
- The copied legacy undeclared `title` Low Stock guard was invalid; Stock Out is a fixed non-Low-Stock view, so the irrelevant guard is removed. Original search predicate is preserved exactly.
- Empty input keeps every item; no trimming, threshold recalculation or sorting introduced. Status values are original fixtures.
- Add/View/Edit remain no-op; no invented Stock Out workflow. Stable item IDs and numeric colSpan replace index keys/string span. Existing JSX/classes otherwise retained.
- See _forbidden.md and _theme_contract.md. Inventory Items, Low Stock and Stock In leaves unchanged; Damage/Loss and mess-food stock ownership outside this batch. Source structure only; no runtime, backend, standalone, security, theme or CI qualification.


## S10E2 — Final domain routing contract
The pure owner_inventory root redirects to Items. Domain layout and sidebar consume centralized domain navigation and leaf URL maps; leaf business implementation remains independent. Existing canonical page and legacy query-preserving redirect are unchanged. No new business dependency, API or state; source-only closure, not runtime or delivery qualification.
