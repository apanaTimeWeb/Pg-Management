# Owner Subscription — Domain Map

Status: PARTIAL — RBG-S06I structural checkpoint.

## Ownership
Owner subscription plans and entitlement lifecycle, distinct from student billing and ledger accounting. Existing plan and subscription collections and upgrade operation establish source-level ownership; backend contract and verified payment confirmation are missing.

## Candidate capability
- `subscription_plans/`: original main relocated, read-only overview/quota meters and plan catalogue extracted into local components; original checkout blob preserved without any new payment behavior. Existing plan data, selection callback and service dependencies retained.
- Existing /frontend_owner/owner_subscription route redirects to canonical leaf. Old component import adapters and root loading/error/config retained pending consumer closure. /owner/subscription is declared in legacy configuration but no matching route or redirect was found; activation deferred along with new sidebar exposure because checkout is not production safe.
- P0: raw payment-card inputs and timer-based success allow local entitlement changes without verified settlement. No new collection, payment execution, service or expanded sidebar exposure. Production checkout must remain blocked until authoritative backend/provider contracts, authorization and security remediation are verified. Do not enter real payment details.

Baseline: `2a9adbeebc0f7dfe776b7a41754ae36bf4d0541e`. Planned workload 17 changed paths. Full autonomous qualification, documentation, runtime and security closure pending.
