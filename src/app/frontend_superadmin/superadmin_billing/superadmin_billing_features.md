# Billing and payments — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Transactions; subscription payments; invoices; refunds; failed payments; outstanding dues; revenue reports. Existing main has hardcoded invoices/refunds; settlement and gateway sidebar tabs require reconciliation.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_billing` (query-preserving redirect).
- Capability: `superadmin_billing/billing_transactions`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing main has hardcoded invoices/refunds; settlement and gateway sidebar tabs require reconciliation.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.


## Phase 2 checkpoint
billing_invoices and billing_refunds extracted as provisional independent preview routes; transaction/settlement/gateway and revenue ownership unresolved.
See role qualification matrix; G4/G5 and runtime not verified.
