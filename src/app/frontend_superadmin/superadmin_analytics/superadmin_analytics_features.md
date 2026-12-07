# Platform analytics — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
PG reports; user reports; subscription reports; financial reports; operations reports. Existing component and mock dashboard statistics; reporting API not verified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_analytics` (query-preserving redirect).
- Capability: `superadmin_analytics/analytics_reports`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing component and mock dashboard statistics; reporting API not verified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
