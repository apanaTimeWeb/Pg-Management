# Owner Dashboard — Domain Map

**Migration status:** PLANNED — domain directory established; code not yet relocated

## Ownership

Dashboard. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `dashboard`
- `owner_dashboard`

## Candidate autonomous capabilities

- `dashboard_overview`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## RBG-S22A — Bounded Dashboard Overview service separation
Canonical dashboard_overview already owns the executive/operational UI and local test projection. S22A extracts the existing shared aggregate's revenue/expense and chart/table calculations into leaf utilities and helper-specific types; existing public service, interface, consumers, storage reads, routes, providers and result shape remain. Historical planned status above is the original baseline, not current closure. Current status: PARTIAL — internal calculation separation source-verified; shared service/public type relocation and complete qualification pending exhaustive closure. See leaf feature/forbidden documents. No runtime/build/backend/security/CI qualification.

## RBG-S22K — Remaining dashboard aggregation separation
At baseline `d300fb29815d6aa2a5a8cb206e48ac90be5ae3e6`, the S22A revenue/expense and chart/table helpers are retained exactly. Remaining no-property result, net profit/yearly projection, complaint count and occupancy/operational proxy calculations now live in dashboard_overview utilities with helper return subsets. Public OwnerDashboard service still owns property selection, storage reads/filters and final assembly; no consumer path, lifecycle or route changed. Source-only reconstruction and complete tree verification; full qualification remains pending.
