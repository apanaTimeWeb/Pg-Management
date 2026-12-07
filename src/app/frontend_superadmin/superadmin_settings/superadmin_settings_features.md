# Platform settings — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Platform defaults; PG settings; notification rules; security policy; storage. Legacy settings adapter includes browser-storage import/export; unsafe for production.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_settings` (query-preserving redirect).
- Capability: `superadmin_settings/settings_configuration`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Legacy settings adapter includes browser-storage import/export; unsafe for production.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
