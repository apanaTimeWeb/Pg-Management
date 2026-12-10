# Owner Inventory Items — Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (S10A, Owner source scope).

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
