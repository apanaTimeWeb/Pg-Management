# Feature controls — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Feature flags; system version. Existing mock-driven feature state; actual flag mutation contract unverified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_feature_flags` (query-preserving redirect).
- Capability: `superadmin_feature_flags/feature_flags_controls`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing mock-driven feature state; actual flag mutation contract unverified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
