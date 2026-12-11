# Manager Finance — Domain Map

Status: structural migration; full compliance pending. Source commit 259c2232583b5aeb5d49b4dceaff7e8c1a2217ba.

| Submodule | Lifecycle | Scope |
|---|---|---|
| finance_fees | Invoice and collection | Existing fee list/breakdown/filter and full cash recording |
| finance_expenses | Expense record | Existing expense list, grocery metrics and restricted review form |

5-Gate assessment: independent routes and lifecycles, local source count within target, separate read/mutation shapes, no distinct autonomous modules for status filters, history or payment dialog. Standalone testability and actual backend alignment remain unverified. Domain layout owns navigation only. Root redirects to fees (or expenses query), preserving query parameters. Old finance/expense URLs configured in next.config.ts.

## Closure ledger
- Fees: original main extracted; invoice and full cash formulas retained; unsupported inputs made explicit, no fake transaction history.
- Expenses: original sample page and existing implementation retained; write not newly activated because owner-scoped reader and manager authorization mismatch.
- Route/sidebar/config: only necessary integration paths changed. No actual payment/expense records altered by migration.
- Remaining: host contracts, server authorization, idempotency, atomic writes, localization, MSW scenarios, standalone harness, host stubs, theme and runtime release gates. No final freeze or full-compliance claim.
