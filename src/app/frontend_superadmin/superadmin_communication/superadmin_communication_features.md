# Communications — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Announcements; notification templates; delivery logs; provider status. Provider configuration overlaps integrations; delivery contract unverified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_communication` (query-preserving redirect).
- Capability: `superadmin_communication/communication_announcements`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Provider configuration overlaps integrations; delivery contract unverified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
