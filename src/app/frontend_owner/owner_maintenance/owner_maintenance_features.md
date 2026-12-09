# Owner Maintenance — Domain Map

**Migration status:** RBG-S09A — sample preventive task structural migration complete; domain closure pending.
Baseline: a54c7b244b0f2faa5fcde22d62f025c27d7ce9c7.

## Ownership
Two candidate autonomous leaves: maintenance_contracts (AMC contracts) and maintenance_preventive (preventive schedule and existing sample task view). Existing root mixed management screen also includes complaint log and KPI context; preserve it until ownership reconciliation with owner_complaints. Do not create a third maintenance business leaf merely for the log.

## Existing routes
| Entry | Current implementation |
|---|---|
| /frontend_owner/complaints_maintenance/maintenance | Route-only wrapper to canonical preventive sample Main; original sidebar remains |
| /frontend_owner/owner_maintenance/maintenance_preventive | Canonical sample task Main |
| /frontend_owner/owner_maintenance | Original mixed AMC, preventive schedule and complaint log; unchanged |

## S09A scope and next steps
Sample task source split into Main, Table, Modal, hook, typed fixture, types, root URL config and leaf documentation. Domain docs established. Sample search, predefined insertion, date formatting, modal and no-op controls preserved; no new API. Existing mixed management screen, storage and navigation unchanged. S09B: AMC contracts extraction; S09C: stored preventive schedule extraction; subsequent bounded domain closure reconciles complaint log/KPI ownership, pure domain shell, navigation and legacy URLs. The proposed sequence is based on observed source, not verified backend boundaries.

## Verification scope
Source structural inspection and candidate tree/import checks only. No runtime, backend, security audit, CI or release qualification.
