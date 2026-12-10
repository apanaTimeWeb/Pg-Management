# Owner Accounting — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06D and RBG-S06E.

## Ownership
Internal accounting, distinct from student billing. Actual transaction, payment, expense, deposit and reporting aggregate boundaries require verified contracts. Legacy sample records are not authoritative accounting classification.

## Candidate capabilities
- `accounting_transactions/`: Income and Expenses relocated from legacy pages. Original 165-line mock implementations have the same transaction collection, table, controls and local state, with eleven exact source differences parameterized. The previously planned `accounting_income/` and `accounting_expenses/` remain unqualified as independent capabilities; no duplicate nano-modules created.
- Financial Reports (`accounts/reports`): relocated into `accounting_transactions/` as the third transaction view. Source comparison shows the same sample collection, table and local record mutation, with a combined income/expense list, two search-filtered totals and a distinct audit-record mock insertion. No separate `accounting_reports/` nano-module created; independent production reporting contract remains unverified. General `owner_reports/` analytics and business intelligence remain unchanged.
- `accounting_tax/`: original Tax & Compliance component relocated byte-for-byte in RBG-S06G; GST/TDS/checklist views retained. Tax capability and non-tax license ownership remain provisional; panel extraction and fixture separation blocked and pending. Legacy import adapter retained; old routes redirected.
- Vendors: relocated to independent `owner_vendors/vendors_directory/` in RBG-S06F; not an Accounting sub-module. Original legacy URL retained via redirect.
- `owner_finance`: existing mixed service-backed income/payments, expenses, invoices, deposits, charts and KPIs remain at their current paths pending consumer and aggregate ownership closure. `OwnerTransactions.ts` mutates payment/invoice/student and expense records; no service decomposition attempted here.

Baseline: `34a7fe3ef0a0fa8c2be804e931002962f1baae7e`. Full documentation, schema/API, business isolation, runtime and delivery verification pending. Candidate naming is provisional; no claim of a common production accounting aggregate.

RBG-S06E baseline: `b08f4477eb9f1dd54edda7c8d66a1b5bc37b905b`. Nine changed paths planned. The legacy Reports URL is retained through a temporary redirect. Vendors, Tax, mixed Finance and general Reports remain outside the scope.

RBG-S06G baseline: `8d5d1d3bfe807867a778f4cdaef695e291ae6255`. Narrowed relocation-only checkpoint, 13 changed paths planned. Mixed Finance and other domains unchanged; no filing or verified statutory operation introduced.

## RBG-S22M1 — Existing Finance accounting calculations
Canonical accounting_transactions now owns the original expense sum and expense record construction, distinct from sample transactions and S21E seed. Mixed Finance host retains owner/property filtering, reads/writes and public contracts; Payroll and Manager complaint expense calls unchanged. Seed-specific separation remains RBG-S22M2. Source-only.

## RBG-S22M2 — Finance-specific demo seed ownership
The independent legacy Finance auto-seed expense inputs and one-at-a-time expense record construction now belong to accounting_transactions mocks/fixtures. Existing global expense-empty gate, first owner property choice, insert loop and following billing seed writes remain in OwnerSeed. S21E role seed remains distinct. No new persistence or qualification.
