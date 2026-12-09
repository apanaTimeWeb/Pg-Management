# Owner Billing — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06A.

## Scope and ownership
Student-facing financial records. Keep customer billing distinct from internal accounting. Actual invoice/payment/expense/deposit aggregate boundaries require source and supplied-contract verification. No new service or persistence introduced.

## Candidate capabilities
- `billing_rent/`: rent and dues views relocated from legacy pages. Same mock record list and actions; Dues retains its original Pending default.
- Payments, Receipts, Fines, Refunds: legacy routes remain intact pending separate RBGs and duplicate comparison; separate autonomous qualification not yet verified.
- `owner_finance`: mixed service-backed income, expenses, invoices, deposits and related components remain intact. Do not move or duplicate mixed-domain service code until consumer and aggregate ownership closure.

Baseline: `a536fff877e755b8fc396bc50e85262732cb5591`. Full documentation, schema/API, business isolation, runtime and delivery verification pending.
