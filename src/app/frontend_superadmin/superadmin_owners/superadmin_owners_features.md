# Owner administration — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Owner directory; approvals; create owner; role permissions; owner detail. Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_owners` (query-preserving redirect).
- Capability: `superadmin_owners/owners_directory`
- Capability: `superadmin_owners/owners_detail`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing generic route screen and separate rich component retained; reconcile behavior and verify access contract.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
