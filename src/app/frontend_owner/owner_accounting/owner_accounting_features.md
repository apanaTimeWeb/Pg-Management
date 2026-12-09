# Owner Accounting — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06D.

## Ownership
Internal accounting, distinct from student billing. Actual transaction, payment, expense, deposit and reporting aggregate boundaries require verified contracts. Legacy sample records are not authoritative accounting classification.

## Candidate capabilities
- `accounting_transactions/`: Income and Expenses relocated from legacy pages. Original 165-line mock implementations have the same transaction collection, table, controls and local state, with eleven exact source differences parameterized. The previously planned `accounting_income/` and `accounting_expenses/` remain unqualified as independent capabilities; no duplicate nano-modules created.
- `accounting_reports/`: existing `accounts/reports` remains pending separate RBG.
- `accounting_tax/`: existing `owner_tax` remains pending separate RBG and contract qualification.
- `accounts/vendors`: separate Vendors candidate; legacy source remains unchanged.
- `owner_finance`: existing mixed service-backed income/payments, expenses, invoices, deposits, charts and KPIs remain at their current paths pending consumer and aggregate ownership closure. `OwnerTransactions.ts` mutates payment/invoice/student and expense records; no service decomposition attempted here.

Baseline: `34a7fe3ef0a0fa8c2be804e931002962f1baae7e`. Full documentation, schema/API, business isolation, runtime and delivery verification pending. Candidate naming is provisional; no claim of a common production accounting aggregate.
