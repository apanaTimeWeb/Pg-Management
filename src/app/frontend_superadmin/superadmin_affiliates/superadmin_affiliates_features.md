# Affiliate program — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Active partners; commission payouts; program settings. Existing screen is a no-data-configured placeholder; partner/payout contracts absent.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_affiliates` (query-preserving redirect).
- Capability: `superadmin_affiliates/affiliates_partners`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing screen is a no-data-configured placeholder; partner/payout contracts absent.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
