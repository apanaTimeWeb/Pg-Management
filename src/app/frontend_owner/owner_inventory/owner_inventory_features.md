# Owner Inventory — Domain Map

**Migration status:** IN_PROGRESS — S10A–S10D planned leaf source migrations complete; domain closure pending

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


## S10B — Stock In
- Canonical leaf: `inventory_stock_in`; independent existing sample list migrated into Main, Header, Filters, Table, hook, types, constants, URL map, route utility and documentation. The legacy Stock In screen has no inward transaction or persistence; none is invented. The undefined copied Low Stock title guard is removed for the fixed Stock In view.
- Old Stock In route remains a query-preserving redirect. OwnerLayout sidebar consumes OWNER_INVENTORY_STOCK_IN_ROUTES.page; S10A routes, view matching and leaf blobs unchanged. Local fixture/component duplication is intentional under the approved independent leaf plan; backend aggregate boundaries are not verified.
- S10A deferred navigation documentation reconciled alongside S10B. Stock Out, Damage/Loss, mess-food stock ownership and pure domain shell/layout/navigation closure remain pending.
- S10B ledger: 17 physical paths (13 new leaf files, one legacy route replacement, OwnerLayout, domain map and role navigation map). Source structure only; no runtime, backend, security or CI work.


## S10C — Stock Out
- Canonical leaf: `inventory_stock_out`; independent existing sample list migrated into Main, Header, Filters, Table, hook, types, constants, URL map, route utility and documentation. The legacy Stock Out screen has no outbound transaction, stock deduction or persistence; none is invented. The undefined copied Low Stock title guard is removed for the fixed Stock Out view.
- Old Stock Out route remains a query-preserving redirect. OwnerLayout sidebar consumes OWNER_INVENTORY_STOCK_OUT_ROUTES.page; S10A/S10B routes, view matching and leaf blobs unchanged. Local fixture/component duplication is intentional under the approved independent leaf plan; backend aggregate boundaries are not verified.
- Damage/Loss, mess-food stock ownership and pure domain shell/layout/navigation closure remain pending.
- S10C ledger: 17 physical paths (13 new leaf files, one legacy route replacement, OwnerLayout, domain map and role navigation map). Source structure only; no runtime, backend, security or CI work.


## S10D — Damage / Loss
- Canonical leaf: `inventory_damage_loss`; independent existing sample list migrated into Main, Header, Filters, Table, hook, types, constants, URL map, route utility and documentation. The legacy screen has no damage report, loss ledger, stock adjustment or persistence; none is invented. The undefined copied Low Stock title guard is removed for the fixed Damage / Loss view.
- Old Damage / Loss route remains a query-preserving redirect. OwnerLayout sidebar consumes OWNER_INVENTORY_DAMAGE_LOSS_ROUTES.page; S10A–S10C routes, view matching and leaf blobs unchanged. Local fixture/component duplication is intentional under the approved independent leaf plan; backend aggregate boundaries are not verified.
- All four planned Inventory leaves now own the five original Inventory views. Mess-food stock ownership, pure domain shell, layout, default redirect, canonical navigation configuration, legacy reference and final documentation reconciliation remain pending in S10E.
- S10D ledger: 17 physical paths (13 new leaf files, one legacy route replacement, OwnerLayout, domain map and role navigation map). Source structure only; no runtime, backend, security or CI work.


## S10E1 — Mess-food stock source ownership
- Standalone Kitchen Stock empty view and the separate populated Kitchen Inventory tab are distinct original presentations of kitchen items. Both now belong to inventory_items; no new autonomous backend aggregate or shared stock dataset asserted. The standalone route redirects to the canonical kitchen_stock page; the pre-existing mixed Mess/Food route mounts the canonical panel at its existing tab boundary, without changing any other content/state.
- Food domain map records the boundary. Existing five Inventory views and leaf business files unchanged. Original no-op controls and styling retained. Backend contract verification remains explicitly outside scope.
- S10E1 ledger: 11 physical paths (3 new, 8 modified); final domain routing shell and documentation closure follow in S10E2.
