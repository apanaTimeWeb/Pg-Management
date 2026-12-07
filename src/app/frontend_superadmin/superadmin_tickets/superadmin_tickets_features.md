# Support helpdesk — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Ticket list; categories/status filters; detail; creation and actions. Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_tickets` (query-preserving redirect).
- Capability: `superadmin_tickets/tickets_helpdesk`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
