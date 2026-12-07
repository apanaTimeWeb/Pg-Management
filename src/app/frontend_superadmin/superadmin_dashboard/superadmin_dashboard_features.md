# Executive dashboard — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
KPIs; acquisition chart; latest requests. Existing dashboard adapter reads mock statistics.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_dashboard` (query-preserving redirect).
- Capability: `superadmin_dashboard/dashboard_overview`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing dashboard adapter reads mock statistics.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
