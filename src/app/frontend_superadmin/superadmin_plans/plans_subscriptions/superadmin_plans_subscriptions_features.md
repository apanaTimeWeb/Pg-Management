---
feature: "superadmin_plans_subscriptions"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Subscription plans — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Subscription plans is part of the Superadmin role. Existing UI evidence: Pricing plans; active subscriptions; feature access; renewal workflows. Existing local plan adapter; entitlements and billing contracts not verified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminPlansSubscriptionsHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state, feature access notice and archive selection remain unchanged.
- Route presentation contract only. Retained legacy pricing adapter and its cross-role Owner consumer remain a dependency and persistence finding; verified subscription, renewal, pricing, authorization and tenant contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `api/superadmin_plans_subscriptions.api.ts`
- `components/SuperadminPlansSubscriptionsCard.tsx`
- `components/SuperadminPlansSubscriptionsEditModal.tsx`
- `components/SuperadminPlansSubscriptionsGrid.tsx`
- `components/SuperadminPlansSubscriptionsHeader.tsx`
- `components/SuperadminPlansSubscriptionsMain.tsx`
- `config/superadmin_plans_subscriptions.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminPlansSubscriptionsActions.ts`
- `hooks/useSuperadminPlansSubscriptionsData.ts`
- `loading.tsx`
- `mocks/superadmin_plans_subscriptions_mock_plans.ts`
- `page.tsx`
- `types/superadmin_plans_subscriptions.types.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_plans/plans_subscriptions`.

Observed capabilities: Pricing plans; active subscriptions; feature access; renewal workflows

- `components/SuperadminPlansSubscriptionsCard.tsx`
- `components/SuperadminPlansSubscriptionsEditModal.tsx`
- `components/SuperadminPlansSubscriptionsGrid.tsx`
- `components/SuperadminPlansSubscriptionsHeader.tsx`
- `components/SuperadminPlansSubscriptionsMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_plans`. Canonical route: `/frontend_superadmin/superadmin_plans/plans_subscriptions`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_plans_subscriptions.url_config.ts`. Existing local adapter files: `api/superadmin_plans_subscriptions.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminPlansSubscriptionsActions.ts`, `hooks/useSuperadminPlansSubscriptionsData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Pricing plans; active subscriptions; feature access; renewal workflows. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing local plan adapter; entitlements and billing contracts not verified.

## 7. Permissions and Role Rules

Role visibility is Superadmin. Browser checks are not server authorization. BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND: verify permissions for every operation.

## 8. State Ownership & Architecture Flow

Business artifacts physically reside in this capability folder. Existing React state, mock adapters and any legacy host dependencies are retained; state ownership and sibling firewall require a complete audit.

## 9. Offline, Loading, Empty, and Error States

Physical async route files: `error.tsx`, `loading.tsx`. NOT_VERIFIED: loading/empty/error/permission/offline/partial states and skeleton stability.

## 10. Security and PII Rules (Data Masking & Guards)

P0: existing browser-based authentication and/or local mock business data do not establish production security. No production secrets, PII persistence or unsafe authorization assumptions may be introduced. Masking and tenant isolation remain unverified.

## 11. Accessibility Requirements (A11y)

NOT_VERIFIED: keyboard navigation, labels, focus restore, contrast, reduced motion, responsive reflow and WCAG 2.2 AA. Verify against the actual screen.

## 12. Background Tasks & Realtime Events

CONTRACT_MISSING where background jobs or realtime operations are applicable; no event topics, polling cadence or server job endpoints are asserted.

## 13. Feature Flags & Tenant Settings

NOT_VERIFIED: tenant settings and flag consumption. Do not infer entitlement behavior from UI labels.

## 14. Cache Invalidation & Consistency

NOT_VERIFIED: mutation reconciliation, query invalidation and tenant/logout cache isolation. No production cache behavior is claimed.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing local plan adapter; entitlements and billing contracts not verified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_plans_subscriptions_mock_plans.ts`. Existing preview test: `tests/SuperadminPlansSubscriptionsPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing local plan adapter; entitlements and billing contracts not verified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminPlansSubscriptionsPreviewHarness.tsx`. Regression test: `tests/SuperadminPlansSubscriptionsPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_plans/plans_subscriptions/tests/SuperadminPlansSubscriptionsPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation. Existing legacy local-storage service remains a host dependency. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_plans/plans_subscriptions`; register `/frontend_superadmin/superadmin_plans/plans_subscriptions`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Static decomposition checkpoint — 2026-12-07

Source checkpoint `d8e14a87ee14ba7841a75f3412777c62c826a0f4`: 11 executable business files. Existing preview JSX now lives in the following capability-owned sections (no new server contract):
- `components/SuperadminPlansSubscriptionsRenewalPreview.tsx`

This user-approved static-only continuation does not execute runtime tests or build. The local preview harness remains, while complete standalone host contracts, canonical MSW transport coverage and backend lifecycle alignment are not established. See role-level PHASE_2_STATIC_HANDOFF.md for measured evidence and outstanding source findings.


## Residual Batch 8 — legacy form/action boundary

Existing local draft constraints are validated using a capability-owned Zod schema at the action boundary; unsuccessful local writes are reported, and form labels are associated with controls. Explicit local demonstration notice retained. This does not establish React Hook Form migration, full modal keyboard/focus behavior, or a verified server mutation. See role repair ledger for exact commits and static evidence. Regression coverage authored, not executed.


## Residual Batch 10

Active create-plan preview extracted to a local native modal, existing fields and disabled persistence preserved. Legacy edit form now owns validated RHF/Zod draft, and action hook accepts draft or prior event entry point. Sample plans and browser adapter remain distinct; no authoritative price/entitlement contract. Regression source authored, not executed.


## Residual Batch 11

Legacy update adapter validates nonempty defined partial price/limit patches against existing form schema before writing. Rejects unknown fields including metadata and fields not exposed by this edit form; external callers of broad legacy signature require review. Local storage/audit remains non-authoritative. Regression source expanded, not executed.


## Residual Batch 13

Legacy plan adapter uses existing shared key, excludes deleted plan records and rejects missing/deleted update targets. Existing empty-store seed retained; no reseeding deleted-only records. Local audit write is nontransactional and not authoritative. Regression source expanded, not executed.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

The existing local plan adapter distinguishes failure before persistence from failure of the subsequent local audit insert. A specific error reports the completed plan write and missing audit entry; legacy action hook closes the editor, requests refresh and reports the warning instead of false failure. No rollback, atomic transaction or server audit guarantee. Legacy fixture refetch remains a no-op where previously defined; main preview remains read-only. Regression source authored; not executed.


## Phase 4 Batch 1 — production containment

List/seed and update reject production and non-browser use before storage. Existing development/test seed/patch and partial audit failure behavior retained; no atomic audit transaction or production entitlement contract.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `60efcd3fe8efd6105822685d9660096015165c79` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_PLANS_SUBSCRIPTIONS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Pricing plans; Active subscriptions; Feature access; Renewal workflow.
- Retained adapter evidence: plansApi.listPlans/updatePlan — local seeds and price/limit updates; partial audit errors retained. Needed authoritative evidence (requirements, not a proposed server schema): Plan pricing and units, entitlements, renewal and immutable audit rules.
- Added `api/superadmin_plans_subscriptions.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminPlansSubscriptionsPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — preview architecture

Extracted owning child components `SuperadminPlansSubscriptionsPricingPlansPanel.tsx`, `SuperadminPlansSubscriptionsActiveSubscriptionsPanel.tsx` from `SuperadminPlansSubscriptionsMain.tsx`. Existing preview markup, sample values, disabled operations, selector semantics and state ownership retained; only local child imports added. Added one regression case to existing preview harness test; not executed. No endpoint or host contract change.


## Closure A1 — canonical source naming

- Moved types/SuperadminPlansSubscriptions.types.ts to types/superadmin_plans_subscriptions.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_plans_subscriptions.url_config.ts (blob 60efcd3fe8efd6105822685d9660096015165c79). Literal route destinations: `/frontend_superadmin/superadmin_plans`, `/frontend_superadmin/superadmin_plans/plans_subscriptions`, `/frontend_superadmin/superadmin_plans?tab=subscriptions`, `/frontend_superadmin/superadmin_plans?tab=workflow`, `/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=plans`, `/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=subscriptions`, `/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=features`, `/frontend_superadmin/superadmin_plans/plans_subscriptions?view=workspace&tab=workflow`.
- Source tab selectors: `plans`, `subscriptions`, `features`, `workflow`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_plans_subscriptions.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_plans_subscriptions.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 18; component files: 11; local mock sources: 1; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminPlansSubscriptionsPreviewHarness.tsx (blob 582c6559003f71e64e415b13a72881fb061a0bc3); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (6, all NOT_RUN): tests/SuperadminPlansSubscriptionsLegacyAdapter.test.ts, tests/SuperadminPlansSubscriptionsLegacyDraft.test.ts, tests/SuperadminPlansSubscriptionsLegacyModal.test.tsx, tests/SuperadminPlansSubscriptionsPreviewHarness.test.tsx, tests/superadmin_plans_subscriptions.query_keys.test.ts, tests/superadmin_plans_subscriptions.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminPlansSubscriptionsActiveSubscriptionsPanel.tsx`
- `components/SuperadminPlansSubscriptionsCard.tsx`
- `components/SuperadminPlansSubscriptionsCreatePreview.tsx`
- `components/SuperadminPlansSubscriptionsEditModal.tsx`
- `components/SuperadminPlansSubscriptionsGrid.tsx`
- `components/SuperadminPlansSubscriptionsHeader.tsx`
- `components/SuperadminPlansSubscriptionsLegacyRecords.tsx`
- `components/SuperadminPlansSubscriptionsMain.tsx`
- `components/SuperadminPlansSubscriptionsPricingPlansPanel.tsx`
- `components/SuperadminPlansSubscriptionsRenewalPreview.tsx`
- `components/SuperadminPlansSubscriptionsRouteHost.tsx`

### Local source boundaries
- `api/superadmin_plans_subscriptions.api.ts`
- `api/superadmin_plans_subscriptions.query_keys.ts`
- `hooks/useSuperadminPlansSubscriptionsActions.ts`
- `hooks/useSuperadminPlansSubscriptionsData.ts`
- `schemas/superadmin_plans_subscriptions_legacy_draft.schemas.ts`
- `schemas/superadmin_plans_subscriptions_stored_record.schemas.ts`
- `types/superadmin_plans_subscriptions.types.ts`

### A3 targeted behavior and limitations

Existing local validation, save, audit-failure and error notifications have stable capability-local IDs. Host toast wrapper and transactional service remain unavailable. Tests are NOT_RUN.

## Closure A5/A6 — combined residual static checkpoint

Existing local edit dialog guards dirty close/Escape, provides keep/discard controls and dirty-only unload protection. Existing validation and save contract retained. External edit target or router transitions not intercepted.

Candidate source/catalog blob evidence:
- `components/SuperadminPlansSubscriptionsEditModal.tsx` — 08485ac81ca417fd4654b5b54c6744f928bc5a13
- `locales/superadmin_plans_subscriptions_en.json` — 74b95869a0e74afcfc7bfc7d3cd993b7b94e8d0a
- `locales/superadmin_plans_subscriptions_hi.json` — cd979935c909cac66f145a0803ba75588968fa9f
- `tests/SuperadminPlansSubscriptionsLegacyModal.test.tsx` — fac797f5b5aa6d675302a55222fc2cd0aa66ced9

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
