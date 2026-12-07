# Property portfolio — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
All PGs; pending; suspended/expired; archived; onboarding; details. Existing generic route and PG management component retained; status filters are not automatically independent aggregates.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_properties` (query-preserving redirect).
- Capability: `superadmin_properties/properties_portfolio`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing generic route and PG management component retained; status filters are not automatically independent aggregates.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.


## Phase 2 checkpoint
properties_onboarding extracted as provisional independent wizard preview; portfolio status filters remain internal; permission and activation contracts unresolved.
See role qualification matrix; G4/G5 and runtime not verified.
