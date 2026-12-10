# Owner Maintenance — Final Domain Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE (Owner domain source scope).

## Canonical ownership
Two autonomous business leaves: maintenance_contracts (read-only AMC contracts) and maintenance_preventive (sample task view and stored preventive schedule). Complaint Log is owned by owner_complaints/complaints_tickets, not a third maintenance business module. The pure domain root contains framework page/layout/loading/error, its three docs, exact root URL configuration and two business leaves plus one explicitly routing-only route group.

## Routes
| Entry | Destination / view |
|---|---|
| /frontend_owner/owner_maintenance | Redirect to /frontend_owner/owner_maintenance/management; original AMC default retained |
| /frontend_owner/owner_maintenance/management | Original mixed management host: AMC, Preventive Schedule and Complaint Log tabs; four shared KPIs and refresh |
| /frontend_owner/owner_maintenance/maintenance_contracts | Independent canonical AMC leaf |
| /frontend_owner/owner_maintenance/maintenance_preventive | Independent canonical sample task default |
| /frontend_owner/owner_maintenance/maintenance_preventive?view=sample | Sample task view |
| /frontend_owner/owner_maintenance/maintenance_preventive?view=schedule | Stored schedule view |
| /frontend_owner/owner_complaints/complaints_tickets?view=log | Independent Complaint Log owned by complaints_tickets |
| /frontend_owner/complaints_maintenance/maintenance | Fixed sample redirect; preserves unrelated and repeated queries |
| /owner/maintenance | Compatibility redirect in next.config.ts to management |

Root layout is links and children only. OwnerLayout Maintenance link still selects the sample view, preserving the old sidebar destination semantics; active state follows the canonical maintenance domain. The role URL registry uses management. No unrelated sidebar links changed.

## Route composition, not a third business leaf
The (owner_maintenance_management) route group owns the framework management page and route-only presentation adapters: OwnerMaintenanceManagementComposition, Header, Statistics, Tabs and OwnerMaintenanceRouteUtilities. The composition calls each leaf's existing hook, loads AMC then schedule then complaints, retains property-change refresh and local AMC-default tab state, and forwards computed KPI values and records to presentational children. It performs no localStorage reads, record filtering, derived arithmetic, validation or mutation. It is the documented cross-feature routing host; business leaves do not import one another. The additional management route is deliberate: preserving the original mixed UI without coupling the independent AMC page to other business leaves.

## Leaf ownership and flows
- AMC: OwnerMaintenanceContractsMain -> Table; useOwnerMaintenanceContracts owns original spg_amc_contracts read, property/deleted filter, value/active/expiring calculations. Refresh, date/amount/status/phone/empty presentation retained.
- Preventive: OwnerMaintenancePreventiveMain selects SampleMain or ScheduleMain; SampleMain -> Table + Modal and useOwnerMaintenancePreventiveSample owns original local sample interaction. ScheduleMain -> ScheduleTable and useOwnerMaintenancePreventiveSchedule owns original spg_preventive_schedule read, property filter and overdue count. Sample and stored records remain separate. Missing/unknown/repeated view defaults to sample.
- Complaint Log: OwnerComplaintsTicketsMain selects LogMain -> LogTable; useOwnerComplaintsTicketsLog owns original spg_complaints read, property/deleted filter and count. Read-only log is distinct from existing Oversight and samples.
- Management host retains original three tabs, four KPI cards and refresh. Original sample task modal remains predefined insert with uncontrolled input; View/Edit remain no-ops.

## Dependency, permission and API boundary
React, Next, Lucide, inherited owner theme, existing owner property context and shell. Existing local browser records and sample fixtures are not HTTP DTOs. No verified HTTP endpoints; leaf API maps empty. No new backend permissions, persistence, fake MSW or mutations.

## Source evidence
S09A: 10/10 source comparisons and 8/8 alias imports; S09B: 16/16 and 10/10; S09C: 20/20 and 13/13; S09D1: 14/14 and 19/19; S09D2: 19/19 and 54/54. At pinned tree 98191179e1a941dd4ad175aea949846c20c06622, all 443 Owner TS/JS-family source files read; old Main was consumed only by the root page, obsolete generic config had no direct Owner consumer. Sidebar legacy URL and role registry updated. Old Main and generic config removed; all existing maintenance and complaint business leaf blobs unchanged during S09D2. S09D3 adds exact canonical Main dispatchers without changing existing view branches and reconciles current documentation. S09D3: 8/8 source checks, 9/9 alias imports; original business sources unchanged. Each physical path ceiling independently verified.

## Batch ledger
| Batch | Physical paths | Commit |
|---|---:|---|
| S09A sample task | 16 | 208e518c89d1e56422f16feda703b27f54cb8322 |
| S09B AMC | 15 | 2ce686406d644b9c959997d448276826d6e350b0 |
| S09C stored schedule | 15 | c908d81e9c1a6545c749ffc9aad8e40201cdda8a |
| S09D1 complaint log ownership | 17 | d1f278f52d493d61f997a7fdc0960d81385afd8a |
| S09D2 route and composition closure | 18 | 43f4a062d8d517e9fb2d32e313d668520d9014ad |
| S09D3 canonical Main and documentation reconciliation | 18 | 35b540c69c076f3582aa7440da04c9b36f2e59cd |
| S09D4 final navigation/contract reconciliation | 5 | this commit |

## Scope and known constraints
Structural migration is complete within the requested Owner domain source scope. Existing browser storage, property/session providers and inherited styling are retained; no verified API/standalone/runtime/production/security/accessibility/theme/CI qualification. Installed Next.js guide inspection was unavailable through the repository connector; existing Next route conventions were used. Other roles/repository-wide references were not exhaustively scanned.
Existing sample no-op behavior and legacy literal colors are documented. See both leaf docs and complaint log docs. No new backend contract asserted. Next proposed domain: owner_inventory, an existing planned domain; exact S10 order not verified.

Final routing host integration checklist: `(owner_maintenance_management)/owner_maintenance_management_contracts/owner_maintenance_management_integration_guide.md`.
