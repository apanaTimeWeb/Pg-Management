# Owner Inventory — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S10A–S10E (Owner frontend source scope)

## Ownership

Inventory. Pure frontend domain container with four planned independent leaf repair boundaries; backend aggregate contracts are not verified.

## Existing sources

- `inventory`
- `mess_food stock (frontend source ownership reconciled in S10E1; backend contract unverified)`

## Canonical frontend leaf capabilities

- `inventory_items`
- `inventory_stock_in`
- `inventory_stock_out`
- `inventory_damage_loss`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Canonical leaf routes are authoritative; six original public entries remain routing-only compatibility redirects.
- Final source documentation reconciled. Five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.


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


## S10E2 — Final routing and source closure
- Pure domain root: page.tsx redirects to Items by default, preserving unrelated and repeated query parameters. layout.tsx renders only navigation and children. owner_inventory_url_config.ts aggregates leaf URL maps; owner_inventory_constants/OwnerInventoryNavigation.ts owns ordered labels and hrefs. owner_inventory_utilities/OwnerInventoryRouteUtilities.ts owns default redirect query forwarding. No domain business data, state or rendering.
- OwnerLayout consumes the domain sidebar configuration, keeping the original five labels/order and expansion behavior. Items and Low Stock retain disjoint active matching; the newly canonical Kitchen Stock route highlights Items. Domain layout additionally exposes Kitchen Stock. OWNER_URLS.INVENTORY points to the domain root. Other Owner groups unchanged.
- Canonical routes: /frontend_owner/owner_inventory/inventory_items (Items), /inventory_items/low_stock (Low Stock), /inventory_stock_in (Stock In), /inventory_stock_out (Stock Out), /inventory_damage_loss (Damage / Loss), /inventory_items/kitchen_stock (Kitchen Stock), with all relative paths under /frontend_owner/owner_inventory.
- Compatibility entries: /frontend_owner/inventory/items, /low_stock, /stock_in, /stock_out, /damage_loss (under /frontend_owner/inventory) and /frontend_owner/mess_food/stock. All are thin redirects to corresponding canonical views; query forwarding retained. The original mixed /frontend_owner/mess_food route retains the Kitchen Inventory tab, mounted from inventory_items.
- Four independent leaf source boundaries remain; no shared business state or endpoint contract inferred from identical samples. All five original inventory views and both kitchen presentations preserved at source level. Food menu/meals/attendance/wastage/feedback migration remains separate.
- Source scope: actual Git tree path comparison; 18 selected Owner routing/host source files inspected for legacy references (not a repository-wide exhaustive scan). Old URLs remain intentionally only in compatibility route maps within this inspected scope. Installed Next.js package guide unavailable through repository connector; existing project Next route conventions followed. No runtime, build, backend integration, security, CI, theme or standalone verification.
- S10E2 ledger: 15 physical paths (7 added, 8 modified); S10E1 and S10E2 each independently within 18. See _forbidden.md, _theme_contract.md and leaf feature maps. Structural phase closed in requested source scope.


## S11E3 — Food overview host reconciliation
The former mixed /frontend_owner/mess_food page is now a query-preserving redirect to /frontend_owner/owner_food/overview. The canonical Food overview route-only host mounts OwnerInventoryItemsKitchenInventoryPanel at the same original tab boundary. Standalone Kitchen Stock alias and canonical Inventory route unchanged. No Inventory business source or storage contract changes.
