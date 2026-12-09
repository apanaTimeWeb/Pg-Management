# Owner Maintenance Preventive — S09A Feature Map

**Status:** SAMPLE_STRUCTURAL_MIGRATION_COMPLETE. Stored preventive schedule migration pending.

## Purpose and ownership
Existing maintenance task demo is retained separately from the browser-stored preventive schedule. Both are maintenance task views; no new lifecycle or backend contract is asserted. The demo's complaint-like rows and Create Task action remain intact. Do not merge or delete them as duplicate complaint samples.

## Routes
- Canonical: /frontend_owner/owner_maintenance/maintenance_preventive — sample Main.
- Existing: /frontend_owner/complaints_maintenance/maintenance — route-only compatibility wrapper mounts the same Main; old sidebar URL retained until domain closure.
- Existing /frontend_owner/owner_maintenance mixed management screen unchanged in S09A.

## User flows
1. Open either sample route; see three initial fixture rows.
2. Search title or ticket ID; no matching rows show the existing empty message.
3. Create Task opens the modal; X or Cancel closes it; Submit prepends the original predefined New Task record and closes it. Task Title is uncontrolled and was never used on submit.
4. View/Edit controls retain their existing no-op behavior.

## Component tree and state
Page -> OwnerMaintenancePreventiveSampleMain -> conditional SampleModal + SampleTable. useOwnerMaintenancePreventiveSample owns tickets, searchTerm, isModalOpen, filteredTickets and submitTask. React local state only; fixture factory returns fresh rows. No persistence or network. Table owns existing badge presentation. Stable row ID key and numeric colSpan replace legacy index key/string span; markup and styling otherwise unchanged.

## API and permissions
No verified HTTP endpoints; empty API map. Existing owner parent shell remains authoritative; no permission changes. React, Next, Lucide and inherited theme only; no other feature business imports.

## Source boundaries
See _forbidden.md and _theme_contract.md. Stored schedule, AMC, complaint log and domain root remain outside this first batch. No runtime, backend, security audit, CI or standalone verification.
