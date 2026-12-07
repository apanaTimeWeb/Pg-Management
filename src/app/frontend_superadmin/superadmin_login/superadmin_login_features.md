# Superadmin authentication — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Sign in; role visibility guard; session; logout coordination. Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_login` (query-preserving redirect).
- Capability: `superadmin_login/login_authentication`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
