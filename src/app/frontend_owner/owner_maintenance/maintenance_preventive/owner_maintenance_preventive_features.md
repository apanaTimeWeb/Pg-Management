# Owner Maintenance Preventive — S09C Feature Map

**Status:** PREVENTIVE_STRUCTURAL_MIGRATION_COMPLETE. Domain closure pending.

## Purpose and ownership
Existing maintenance task demo is retained separately from the browser-stored preventive schedule. Both are maintenance task views; no new lifecycle or backend contract is asserted. The demo's complaint-like rows and Create Task action remain intact. Do not merge or delete them as duplicate complaint samples.

## Routes
- Canonical: /frontend_owner/owner_maintenance/maintenance_preventive — sample Main by default (also ?view=sample); ?view=schedule mounts stored ScheduleMain. Missing, unknown or repeated view defaults to sample.
- Existing: /frontend_owner/complaints_maintenance/maintenance — route-only compatibility wrapper mounts the same Main; old sidebar URL retained until domain closure.
- Existing /frontend_owner/owner_maintenance mixed management screen delegates stored schedule hook/table to this leaf; retains original AMC default, refresh and KPI composition.

## User flows
1. Open either sample route; see three initial fixture rows.
2. Search title or ticket ID; no matching rows show the existing empty message.
3. Create Task opens the modal; X or Cancel closes it; Submit prepends the original predefined New Task record and closes it. Task Title is uncontrolled and was never used on submit.
4. View/Edit controls retain their existing no-op behavior.

## Component tree and state
Page -> OwnerMaintenancePreventiveSampleMain -> conditional SampleModal + SampleTable. useOwnerMaintenancePreventiveSample owns tickets, searchTerm, isModalOpen, filteredTickets and submitTask. React local state only; fixture factory returns fresh rows. No persistence or network. Table owns existing badge presentation. Stable row ID key and numeric colSpan replace legacy index key/string span; markup and styling otherwise unchanged.

## API and permissions
No verified HTTP endpoints; empty API map. Existing owner parent shell remains authoritative; no permission changes. React, Next, Lucide and inherited theme; stored schedule uses existing Owner property context. No sibling business imports.

## Source boundaries
See _forbidden.md and _theme_contract.md. AMC and complaint log are outside this batch; mixed domain composition remains temporary. No runtime, backend, security audit, CI or standalone verification.

## Stored preventive schedule (S09C)
- Existing read-only recurring asset tasks are read from spg_preventive_schedule; all or exact propertyId matching, no deleted filter (original behavior). No writes or invented CRUD.
- Canonical ScheduleMain -> ScheduleTable; local loading state and refresh; useOwnerMaintenancePreventiveSchedule owns schedule state, storage read, property filter and exact Overdue count. Mixed parent triggers same load between AMC and complaint loads.
- Table shows asset, task, frequency, last done, next due and status, preserving date formatting, empty state, all status variants and fallback. Existing shared KPI still consumes overdueSchedule from the hook.
- Sample implementation remains separate and unchanged, including original default route and old route wrapper. No new feature for a table/tab.
- Domain root composition, complaint log ownership, navigation and legacy route closure deferred to S09D. Source-only verification; no runtime or standalone qualification.
