# Owner Maintenance Preventive — Final Feature Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (Owner source scope).

## Purpose and ownership
Existing maintenance task demo is retained separately from the browser-stored preventive schedule. Both are maintenance task views; no new lifecycle or backend contract is asserted. The demo's complaint-like rows and Create Task action remain intact. Do not merge or delete them as duplicate complaint samples.

## Routes
- Canonical: /frontend_owner/owner_maintenance/maintenance_preventive — sample Main by default (also ?view=sample); ?view=schedule mounts stored ScheduleMain. Missing, unknown or repeated view defaults to sample.
- Existing: /frontend_owner/complaints_maintenance/maintenance — fixed-view redirect to canonical ?view=sample; preserves unrelated/repeated query values. Owner sidebar uses canonical sample link.
- /frontend_owner/owner_maintenance redirects to /frontend_owner/owner_maintenance/management; routing-only host consumes schedule hook/table, preserving original AMC default, ordered refresh and KPI composition.

## User flows
1. Open either sample route; see three initial fixture rows.
2. Search title or ticket ID; no matching rows show the existing empty message.
3. Create Task opens the modal; X or Cancel closes it; Submit prepends the original predefined New Task record and closes it. Task Title is uncontrolled and was never used on submit.
4. View/Edit controls retain their existing no-op behavior.

## Component tree and state
Page -> OwnerMaintenancePreventiveMain -> OwnerMaintenancePreventiveSampleMain -> conditional SampleModal + SampleTable. useOwnerMaintenancePreventiveSample owns tickets, searchTerm, isModalOpen, filteredTickets and submitTask. React local state only; fixture factory returns fresh rows. No persistence or network. Table owns existing badge presentation. Stable row ID key and numeric colSpan replace legacy index key/string span; markup and styling otherwise unchanged.

## API and permissions
No verified HTTP endpoints; empty API map. Existing owner parent shell remains authoritative; no permission changes. React, Next, Lucide and inherited theme; stored schedule uses existing Owner property context. No sibling business imports.

## Source boundaries
See _forbidden.md and _theme_contract.md. AMC and complaint log are outside this batch; the documented route-only management host composes schedule without owning business behavior. No runtime, backend, security audit, CI or standalone verification.

## Stored preventive schedule (S09C)
- Existing read-only recurring asset tasks are read from spg_preventive_schedule; all or exact propertyId matching, no deleted filter (original behavior). No writes or invented CRUD.
- Canonical Main -> ScheduleMain -> ScheduleTable; local loading state and refresh; useOwnerMaintenancePreventiveSchedule owns schedule state, storage read, property filter and exact Overdue count. Management host triggers same load between AMC and complaint loads.
- Table shows asset, task, frequency, last done, next due and status, preserving date formatting, empty state, all status variants and fallback. Existing shared KPI still consumes overdueSchedule from the hook.
- Sample implementation remains separate and unchanged, including original default route and legacy fixed-view redirect. No new feature for a table/tab.
- S09D completed domain routing and Complaint Log ownership. No cross-leaf business imports in this leaf. Source-only verification; no runtime or standalone qualification.

## S09D final source evidence
S09A: 10/10 source checks, 8/8 imports. S09C: 20/20, 13/13. S09D2 kept leaf sources unchanged; S09D3 adds exact canonical Main and keeps original view-selection branch. Structural migration is complete within the requested Owner domain source scope. Existing browser storage, property/session providers and inherited styling are retained; no verified API/standalone/runtime/production/security/accessibility/theme/CI qualification. Installed Next.js guide inspection was unavailable through the repository connector; existing Next route conventions were used. Other roles/repository-wide references were not exhaustively scanned.

## RBG-S21C — Legacy shared demo-seed fixture ownership
` owner_maintenance_preventive_mocks/fixtures/OwnerMaintenancePreventiveSeedFixtures.ts ` contains the original `spg_preventive_schedule` browser demo seed records as a fresh factory `createOwnerMaintenancePreventiveSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original collection position and retains the existing storage write. This is separate from feature-local UI samples, API/MSW contracts and live data; no new UI wiring or business behavior. The original record expressions, IDs, field values and date calculations are retained. Source-only; no runtime qualification.
