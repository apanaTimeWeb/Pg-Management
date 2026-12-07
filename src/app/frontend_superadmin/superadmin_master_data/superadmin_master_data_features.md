# Master data — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
PG types; room types; bed types; facilities; student categories; document types; ID proof types; fee types; payment modes; complaint categories; maintenance categories; leave types; visitor types; meal types; expenses; notification types. Existing category editor and create/delete dialogs; category lifecycle contracts not verified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_master_data` (query-preserving redirect).
- Capability: `superadmin_master_data/master_data_catalog`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing category editor and create/delete dialogs; category lifecycle contracts not verified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
