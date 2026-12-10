# Owner Inventory — Domain Map

**Migration status:** IN_PROGRESS — S10A Items/Low Stock source migration complete

## Ownership

Inventory. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `inventory`
- `mess_food stock (ownership requires contract verification)`

## Candidate autonomous capabilities

- `inventory_items`
- `inventory_stock_in`
- `inventory_stock_out`
- `inventory_damage_loss`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


## S10A — Items and Low Stock
- Canonical leaf: `inventory_items`; original Items and identical Low Stock variant consolidated into one feature with two fixed-view routes. See leaf feature map for routes, state, data and known legacy exceptions.
- Both old routes remain as query-preserving redirects. OwnerLayout sidebar points to OWNER_INVENTORY_ITEMS_ROUTES.page and .lowStock; exact active handling for Items prevents dual highlight. Other Inventory links unchanged.
- Original four fixtures, name/ID search, status badges, empty state and existing no-op actions retained; undefined legacy title replaced by explicit view.
- Stock In, Stock Out, Damage/Loss, mess-food stock ownership and pure domain shell/layout/navigation closure remain pending. Separate role navigation documentation reconciliation deferred to domain closure to respect the physical path ceiling. No backend or runtime qualification.
- S10A ledger: 18 physical paths (14 new leaf files, two legacy route replacements, OwnerLayout and this domain map).
