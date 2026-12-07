# Subscription plans — Domain map

Status: PARTIAL_STRUCTURAL_CHECKPOINT. Role: Superadmin.

## Scope
Pricing plans; active subscriptions; feature access; renewal workflows. Existing local plan adapter; entitlements and billing contracts not verified.

## Canonical routes
- Domain entry: `/frontend_superadmin/superadmin_plans` (query-preserving redirect).
- Capability: `superadmin_plans/plans_subscriptions`

## Ownership and 5-Gate review
The listed source modules are the first source-preserving migration boundary. Distinct secondary tabs and independent lifecycles require a further qualification review before release; filters and dialog interactions must not be promoted without evidence.

## Known limitations
Existing local plan adapter; entitlements and billing contracts not verified.
No feature has been marked release-ready. No backend endpoint or lifecycle has been invented.
