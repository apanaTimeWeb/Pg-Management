# Accounting transactions — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06D.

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
