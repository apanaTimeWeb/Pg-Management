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

## RBG-S22Q — Legacy Owner plan catalogue internals
`owner_subscription_plans_utilities/OwnerSubscriptionPlansCatalogueProjection.ts` owns exact original `plans.map(p => ({ ...p, features: p.features || [] }))` projection with the existing loose any-array input. OwnerPlans retains original PLANS read, public plansApi.listPlans signature and return behavior. Preserve source order, spread and original truthiness fallback (including fresh empty array on each falsy feature value); no deleted filter, schema validation, sorting, plan seeding, owner scope, lookup, price/limit recalculation, storage write or audit exists in this service. No new contract or UI wiring.
- Actual OwnerSubscriptionPlansMain consumes OwnerPlans, finds owner via userId and matches plan ID/plan_ variants except none/None; usage reads properties, staff and students. Host-stubs directly names the original plansApi. Catalogue/Overview price, feature labels, usage meters and 999/9999 sentinel presentation remain unchanged. S06I checkout and upgrade callback unchanged; retain existing P0 blockers and do not activate or use real checkout.
- S22B/S22N OwnerCreate imports the distinct Superadmin plansApi, which enforces demo environment, validates stored rows, seeds if empty and filters deleted rows. Its update/audit paths and stored schemas remain unchanged. Property creation retains plan-ID fallback, subscription status predicates and property/bed limit calculations. Shared storage seed plan IDs/defaults and S21C subscription fixture are distinct and unchanged.
- Mixed ownersApi.upgradePlan remains at its original path: separate active-subscription lookup, exact plan lookup, original expiration attempt (existing db.OwnerUpdate reference), monthly subscription construction with 30-day expression, insertion and audit. This is not part of OwnerPlans and is not corrected or extracted in this batch. OwnerRead/OwnerCreate mixed owner lifecycles unchanged. No new payment/entitlement contract. Direct consumer inventory is bounded, not exhaustive closure. Exact inverse reconstruction against `5403d98929dc4761a106e3a8eb9377f68a9264be`; source-only, no runtime/build/backend/security/CI qualification.
