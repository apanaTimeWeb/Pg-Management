# Owner Inventory Damage / Loss — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (RBG-S10D, Owner source scope).

## Purpose and routes
Preserves the existing Inventory: Damage Loss sample list of asset and consumable stock. Canonical `/frontend_owner/owner_inventory/inventory_damage_loss` mounts OwnerInventoryDamageLossMain. Legacy `/frontend_owner/inventory/damage_loss` redirects to the canonical page, preserving unrelated and repeated query parameters. The Owner sidebar consumes the canonical route map; existing pathname matching covers the new route. The original heading and sidebar label remain distinct (Damage Loss and Damage / Loss).

## User flows
1. Open Damage / Loss to see the four original item records in their original order, including low-stock records.
2. Enter a case-insensitive name or ID search; clear search to see all four records again. Unmatched search displays “No items found.”
3. Add Item, View and Edit remain the original presentational controls without action handlers. The legacy screen did not implement damage reporting, loss logging, write-offs, stock adjustment, mutations or persistence; none are introduced here.

## Component responsibility and state
Page -> OwnerInventoryDamageLossMain -> Header + Filters + Table. Header retains heading and Add Item; Filters renders controlled search; Table renders item ID/name, category, quantity, status badge, controls and empty state. useOwnerInventoryDamageLoss owns React local search and filtered rows. Types and original fixture constants are leaf-local. No TanStack Query, Zustand, property filtering or browser storage.

## API contract, permissions and dependencies
No consumed HTTP endpoints; empty API map. No backend contract is inferred from the label Damage / Loss. Existing Owner parent shell and permissions unchanged. React, Next, Lucide and inherited application styling only. No sibling business imports; independent local fixture/components intentionally retained under the approved autonomous leaf plan rather than coupling to inventory_items, inventory_stock_in or inventory_stock_out. The plan does not establish a distinct backend aggregate.

## Edge cases and source migration notes
- The copied legacy undeclared `title` Low Stock guard was invalid; Damage / Loss is a fixed non-Low-Stock view, so the irrelevant guard is removed. Original search predicate is preserved exactly.
- Empty input keeps every item; no trimming, threshold recalculation or sorting introduced. Status values are original fixtures.
- Add/View/Edit remain no-op; no invented damage/loss workflow. Stable item IDs and numeric colSpan replace index keys/string span. Existing JSX/classes otherwise retained.
- See _forbidden.md and _theme_contract.md. Inventory Items, Low Stock, Stock In and Stock Out leaves unchanged; mess-food stock ownership and domain closure outside this batch. Source structure only; no runtime, backend, standalone, security, theme or CI qualification.


## S10E2 — Final domain routing contract
The pure owner_inventory root redirects to Items. Domain layout and sidebar consume centralized domain navigation and leaf URL maps; leaf business implementation remains independent. Existing canonical page and legacy query-preserving redirect are unchanged. No new business dependency, API or state; source-only closure, not runtime or delivery qualification.
