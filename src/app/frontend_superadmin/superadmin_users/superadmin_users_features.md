# Identity management — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Residents; managers; cooks; verification queue; restricted accounts; user profile. Existing user status/role filters; authoritative identity and permission API unverified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_users` (query-preserving redirect).
- Capability: `superadmin_users/users_directory`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing user status/role filters; authoritative identity and permission API unverified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
