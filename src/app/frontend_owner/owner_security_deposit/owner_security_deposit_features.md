# Owner Security Deposits — Domain Map

**Migration status:** PARTIAL — route/component relocation only

## Ownership

Security Deposits. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `security_deposit`

## Candidate autonomous capabilities

- `security_deposit_records`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Relocated screen: `security_deposit_records/components/OwnerSecurityDepositRecordsMain.tsx`.
- Preserved inventory: Deposit totals, student/room search, All/Active/Pending Refund/Refunded views, refund action, deduction action UI, collection modal and empty state.
- Open findings: Collection inputs are not fully wired, deduction button has no handler, refund is local mock state. External deposit, deduction and refund contracts are not verified.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.
