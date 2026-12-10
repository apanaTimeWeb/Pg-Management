# Owner Mess / Food — Domain Map

**Migration status:** PLANNED — domain directory established; code not yet relocated

## Ownership

Mess / Food. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `mess_food`
- `owner_food`

## Candidate autonomous capabilities

- `food_menu`
- `food_meals`
- `food_attendance`
- `food_wastage`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


## S10E1 — Kitchen stock ownership boundary
Kitchen item-stock UI is owned by `owner_inventory/inventory_items` in the current frontend source plan. The standalone `mess_food/stock` entry is a query-preserving redirect to the canonical kitchen-stock page. The mixed `mess_food/page.tsx` retains its default Menu tab, existing Kitchen Inventory tab selector and other business content; it mounts OwnerInventoryItemsKitchenInventoryPanel at the existing tab composition boundary. Do not copy that panel back into Food during its future migration. Preserve this composition at a route host, not as a sibling dependency in a Food business leaf. No verified shared backend aggregate or stock mutations; Food's menu, meals, attendance, wastage and feedback remain in their existing sources. Food domain migration remains planned.
