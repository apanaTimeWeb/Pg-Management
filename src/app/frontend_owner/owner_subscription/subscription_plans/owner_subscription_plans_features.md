# Subscription plans — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06I.

## Structural findings and bounded closure
1. Main subscription business component lived outside canonical leaf; relocated.
2. Checkout component lived outside canonical leaf; relocated as unchanged Git blob.
3. Embedded current-plan summary and resource usage meters; extracted into local overview component retaining original logic.
4. Embedded plan catalogue and selection controls; extracted into local catalogue component retaining original callback and UI.
5. Canonical leaf entry, root redirect and layout absent; established without new checkout behavior.
6. Canonical typed route config absent; added. Existing root route preserved; unverified legacy alias deliberately not activated.
7. Missing master/leaf documentation artifacts; partial source-derived trio and domain map established.
8. Missing host dependency inventory; documented original host imports with standalone compilation unverified.

## Source preservation
- Original loading state, current-plan matching, plan/usage reads, property/staff meters, unlimited sentinel rendering, plan price/limits/features, current plan disabling, selection callback, modal invocation and service call retained. Main now imports local components directly. Existing main and checkout compatibility exports retained. Checkout source blob unchanged; no actual payment processed during migration.
- Four executable components, below 5–20 source-file target. No padding or invented service layer. Checkout export identifier is retained until safe remediation.

## Security and contract blockers
- P0: existing checkout collects raw card fields in local React state; timer invokes success without verified provider settlement, and client-side upgrade mutates subscriptions. No real card details should be entered. Do not promote or activate additional navigation/alias until a verified server-side checkout/entitlement contract and security remediation. Existing source behavior is retained only for scoped migration, not endorsed as safe.
- P0/P1: upgrade service expires and inserts subscriptions separately; no verified authorization, atomicity or idempotency. Existing mixed owner service, local browser-store reads and cross-feature dependencies remain unchanged. Service correctness, quotas and plan lifecycle not verified.
- Existing main has unused payment state and legacy typing suppression; extracted catalogue removes two redundant any casts only. Existing meter semantics and visual classes retained. No runtime, API, MSW, full canonical documentation, standalone harness or delivery verification.
- AGENTS.md requires installed Next.js guides, which are not accessible in this connector session. Build/typecheck and runtime NOT_VERIFIED.

Baseline: `2a9adbeebc0f7dfe776b7a41754ae36bf4d0541e`. Planned workload 17 changed paths. Exact source-section reconstruction, original checkout blob identity, route and tree scope verification required before commit.

## RBG-S21C — Legacy shared demo-seed fixture ownership
` owner_subscription_plans_mocks/fixtures/OwnerSubscriptionPlansSeedFixtures.ts ` contains the original `spg_subscriptions` browser demo seed records as a fresh factory `createOwnerSubscriptionPlansSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original collection position and retains the existing storage write. This is separate from feature-local UI samples, API/MSW contracts and live data; no new UI wiring or business behavior. The original record expressions, IDs, field values and date calculations are retained. Source-only; no runtime qualification.
