# Data governance — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Import data; export data; duplicate detection and review. Existing duplicate workflow and import/export controls require verified server contracts.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_data_governance` (query-preserving redirect).
- Capability: `superadmin_data_governance/data_governance_records`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing duplicate workflow and import/export controls require verified server contracts.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.


## Phase 2 checkpoint
data_governance_duplicates extracted as provisional independent preview route; detection and review remain internal; import/export contracts unresolved.
See role qualification matrix; G4/G5 and runtime not verified.
