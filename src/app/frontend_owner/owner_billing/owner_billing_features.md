# Owner Billing — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06A and RBG-S06B.

## Scope and ownership
Student-facing financial records. Keep customer billing distinct from internal accounting. Actual invoice/payment/expense/deposit aggregate boundaries require source and supplied-contract verification. No new service or persistence introduced.

## Candidate capabilities
- `billing_rent/`: Rent, Dues, Payments and Receipts relocated from legacy pages. Exact source comparison establishes a single existing demo record implementation; distinct view labels and initial filters preserved (All, Pending, Paid, Paid). The existing directory name and URL are retained for compatibility, not a claim that all production invoice/payment/receipt aggregates are identical.
- Fines and Refunds: legacy routes remain intact pending RBG-S06C and exact source comparison. Independent capabilities require verified lifecycle contracts; no artificial nano-modules created.
- `owner_finance`: mixed service-backed income, expenses, invoices, deposits and related components remain intact. Do not move or duplicate mixed-domain service code until consumer and aggregate ownership closure.

Baseline: `a536fff877e755b8fc396bc50e85262732cb5591`. Full documentation, schema/API, business isolation, runtime and delivery verification pending.

RBG-S06B baseline: `c54889474b3b84c2f493b2fc5e21c70ef87817ca`. Ten changed paths planned (including both legacy deletions). Payment and receipt services are not invented; existing mixed finance module remains outside this RBG.
