# Accounting transactions — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06D and RBG-S06E.

## Structural findings and bounded closure
1. Income business implementation directly in legacy `accounts/income/page.tsx`; relocated into canonical component.
2. Expenses business implementation directly in legacy `accounts/expenses/page.tsx`; relocated into canonical component.
3. Duplicate source: both 165-line pages share transaction rows, search, table, modal structure and local state; eleven source differences (export, transaction filter, heading, description, modal icon/label, two placeholders, inserted row, metric colors, metric icon, metric label) parameterized without feature eviction.
4. Canonical transaction route absent; validated view dispatch and keyed remount established.
5. Domain root redirect and layout absent; staged shell established.
6. Canonical typed routes absent; Income and Expenses sidebar links updated, legacy host redirects retain old URLs.
7. Domain forbidden/theme and leaf documentation trio missing; partial source-grounded documents created.
8. Host-contract inventory missing; no repository host imports in relocated mock screen. Standalone compile remains unverified.

## Source preservation
- Both sample datasets and separate local states preserved; Income filters Income and Expenses filters Expense, including search-dependent total calculation and signed amounts.
- Income modal retains Rent Received/15000 placeholders, green plus/metric icon, fixed local New Income/15000/Completed insertion. Expenses retains Plumber Fee/1500 placeholders, red plus/metric icon, fixed New Expense/1500/Completed insertion. Original date formatting and all table/actions/empty-state controls preserved.
- Keyed remount keeps independent state on switching view. No accounting API or real money movement introduced.

## Open findings
- Original form fields do not drive local save; Export CSV, Month Filter and row actions lack handlers. Existing sample classifies security deposit received as income; no authoritative accounting classification asserted or silently corrected. Totals are search-filtered sample totals, not an actual financial statement.
- Income/Expense production lifecycles and aggregate boundaries require verified contracts; the one-component candidate is not final autonomous qualification and does not meet target executable file count. No artificial files added to inflate count.
- Existing mixed Finance services, financial reports, vendors, tax and Billing remain unchanged. Query-specific sidebar active styling is a known pre-existing gap.
- Canonical documentation, semantic tokens, schema/API, financial authorization/idempotency, localization, MSW, isolated harness, build/typecheck and runtime checks pending.

Baseline: `34a7fe3ef0a0fa8c2be804e931002962f1baae7e`. Planned workload: 16 changed paths, including two legacy deletions. Pre-commit source/tree parity required.

## RBG-S06E — Financial Reports structural findings

1. Accounting financial reports business implementation lived directly in `accounts/reports/page.tsx`; relocated into the canonical transaction component.
2. Reports duplicated the transaction dataset, search, table, controls and local mutation; parameterized view differences instead of adding a duplicate implementation.
3. Reports-specific behavior (all transaction types, two search-filtered totals, two-column metric layout, blue Add Report Record icon/label, Audit Fee placeholder, fixed New Audit Record/1500/Expense/Completed mock insert) preserved; metrics rendering consolidated with view-specific card selection.
4. Canonical route dispatch lacked reports; validated query dispatch and keyed remount extended.
5. Typed route map lacked financial reports destination; added.
6. Domain shell omitted financial reports link; added.
7. Role sidebar used old literal Reports path; replaced with typed config and temporary host redirect.
8. Domain/leaf docs omitted the combined transaction report workflow and ownership limitations; updated from source evidence.

## Source preservation and remaining limitations
- Reports shows both transaction types, unlike Income and Expenses. Search filters the table and each corresponding total; no new accounting calculations or verified statements introduced. The original mock insertion, labels, styling and controls are retained, including unbound form inputs and unwired CSV/month/filter/row actions.
- Independent local state is retained through the existing keyed remount. Income/Expenses view defaults remain unchanged. The combined report is a view of the existing demo transactions, not proof of a unified production reporting aggregate; the executable-file count and final 5-gate qualification remain open. General Reports & Analytics, Business Intelligence, Vendors, Tax, Billing, Security Deposit and mixed Finance are untouched.
- Existing source mock classifies a deposit as income; not silently reclassified. Financial correctness, permissions, APIs, idempotency, full documentation, standalone harness, build/typecheck and runtime remain NOT_VERIFIED.
- Baseline: `b08f4477eb9f1dd54edda7c8d66a1b5bc37b905b`. Planned workload: 9 changed paths. Exact source-difference specialization and physical tree/scope verification before commit; no runtime execution claim.

## RBG-S21E — Legacy shared expense demo seed
`owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsExpensesSeedFixtures.ts` owns the original eight expense browser seed records, corresponding to the existing Expenses and Financial Reports views. The existing role host calls the factory at its original array creation position and retains the spg_expenses write. Exact IDs, categories, amounts, property relationships and date expressions are retained. Existing income/expense UI samples, mixed Finance services, Dashboard consumers and storage services remain separate and unchanged. No production accounting classification, API/MSW contract or real money movement introduced. Source-only.

## RBG-S22M1 — Shared Finance expense internals
`owner_accounting_transactions_utilities/OwnerAccountingTransactionsExpenseTotal.ts` and `OwnerAccountingTransactionsCreateExpense.ts` own exact original sum and expense construction. Preserve amount addition without coercion, category cast, exp ID, property/description/recordedBy, three separate ISO timestamp reads, actor fields and deletion flag. OwnerStats keeps all original reads and calculations in order; OwnerTransactions keeps original insert and void behavior. Existing Payroll and Manager complaint cost expense calls, public exports, samples and S21E seed unchanged. No new ledger, settlement, validation or audit contract. Exact inverse reconstruction against `f01414f9d8db28be8cf880540b954ce37b824ccf`; source-only.

## RBG-S22M2 — Finance auto-seed expense internals
`owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsFinanceDemoExpenses.ts` owns the exact five dummy expense inputs and per-insertion record expression from OwnerSeed.seedMocksIfEmpty, not S21E's eight-record role seed. Preserve existing expense-empty and owner-property gates, original order, ID, amounts, categories, descriptions, three independent ISO timestamps, system actor fields and deletion flag. Expense inserts still precede both demo payments and demo invoice. No early preconstruction, new writes or cross-leaf imports. Exact inverse reconstruction against `a7faa96388ae8a2d6d0b611a9b48e7d618720713`; source-only.

## RBG-S22V — Retained accounting side-effect boundary

Pinned baseline `ac57e90034df3873cf9e2c47b8cd9e62b1e787ec`: existing S22M1 expense constructor/sum and S22M2 five demo expense record inputs and per-insert constructor re-read. OwnerTransactions.createExpense still builds then inserts and returns void; Manager managerOperations complaint resolution posts maintenance expense when cost > 0, and OwnerPayroll posts staff_salary expense after salary insert and property lookup. Existing order, category, amount, description, ID, actor and timestamps unchanged. Stats scope and global expense-empty mock gate remain shared host responsibilities. Local Accounting Transactions Main uses independent sample state/controls, no Finance API import, host-stubs empty. Do not merge with stored ledger or sample deposit classification. No extra extraction, new ledger or public service relocation; S22V Billing calculation is independent. Source-only, full inbound closure and runtime not verified.
