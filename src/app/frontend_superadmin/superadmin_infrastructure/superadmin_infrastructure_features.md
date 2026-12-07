# Infrastructure health — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Health; error logs; background jobs; maintenance mode. Existing mock health values; do not claim real monitoring without server data.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_infrastructure` (query-preserving redirect).
- Capability: `superadmin_infrastructure/infrastructure_health`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing mock health values; do not claim real monitoring without server data.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
