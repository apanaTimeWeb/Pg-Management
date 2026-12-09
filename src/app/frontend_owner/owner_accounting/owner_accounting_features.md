# Owner Accounting — Domain Map

**Migration status:** PLANNED — domain directory established; code not yet relocated

## Ownership

Accounting. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `accounts/income`
- `accounts/expenses`
- `accounts/reports`
- `owner_finance (accounting operations only)`
- `owner_tax`

## Candidate autonomous capabilities

- `accounting_income`
- `accounting_expenses`
- `accounting_reports`
- `accounting_tax`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.
