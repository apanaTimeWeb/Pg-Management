# Platform audit and security — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Audit logs; login activity; active sessions; security alerts. Existing audit adapter uses local storage, not a verified server audit trail.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_audit` (query-preserving redirect).
- Capability: `superadmin_audit/audit_logs`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing audit adapter uses local storage, not a verified server audit trail.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
