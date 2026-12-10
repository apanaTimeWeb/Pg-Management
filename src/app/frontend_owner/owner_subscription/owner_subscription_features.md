# Owner Subscription — Domain Map

Status: PARTIAL — RBG-S06I structural checkpoint.

## Ownership
Owner subscription plans and entitlement lifecycle, distinct from student billing and ledger accounting. Existing plan and subscription collections and upgrade operation establish source-level ownership; backend contract and verified payment confirmation are missing.

## Candidate capability
- `subscription_plans/`: original main relocated, read-only overview/quota meters and plan catalogue extracted into local components; original checkout blob preserved without any new payment behavior. Existing plan data, selection callback and service dependencies retained.
- Existing /frontend_owner/owner_subscription route redirects to canonical leaf. Old component import adapters and root loading/error/config retained pending consumer closure. /owner/subscription is declared in legacy configuration but no matching route or redirect was found; activation deferred along with new sidebar exposure because checkout is not production safe.
- P0: raw payment-card inputs and timer-based success allow local entitlement changes without verified settlement. No new collection, payment execution, service or expanded sidebar exposure. Production checkout must remain blocked until authoritative backend/provider contracts, authorization and security remediation are verified. Do not enter real payment details.

Baseline: `2a9adbeebc0f7dfe776b7a41754ae36bf4d0541e`. Planned workload 17 changed paths. Full autonomous qualification, documentation, runtime and security closure pending.

## RBG-S22Q — Owner catalogue service internal separation
At baseline `5403d98929dc4761a106e3a8eb9377f68a9264be`, OwnerPlans is an independent read/projection service, not a compatibility-only export. Subscription Plans owns its original catalogue projection while the public service retains storage access and export. S06I catalogue/overview/payment components, S21C subscription seed, mixed owners service and S22B/S22N property subscription dependencies remain unchanged. Superadmin plan validation/seeding/mutation is a distinct contract and is not relocated or copied. Source-only.

## RBG-S22S — Mixed owners service ownership boundary
At baseline `ca3b5e46542c0e589638aba6a13656336080ae2e`, the actual Owner Subscription consumer calls ownersApi.listOwners and upgradePlan. Only the original self-serve upgrade subscription record construction is moved to subscription_plans. Mixed owner provisioning, identity/user joins, owner listing and simulated statistics, Owner360, administrative status/password/note operations and all storage/audit orchestration remain in their legacy host. Current Superadmin Owners Directory and Detail are independent previews, not verified live consumers of this service. Owner Profile remains sample-only, and S20 auth/session ownership remains independent. No cross-role administration relocation or payment/entitlement contract. Source-only; exhaustive consumer closure remains open.
