---
feature: "superadmin_integrations_providers"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Integrations — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Integrations is part of the Superadmin role. Existing UI evidence: Payment gateways; SMS and WhatsApp; biometric devices; webhooks. Existing placeholder UI; provider credentials and gateway contract must not be invented. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Route host: Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the page passes the first tab value (if repeated) as an explicit optional string to the workspace. Existing route/workspace selection remains unchanged.
- Workspace and preview accept `SuperadminIntegrationsProvidersHostInput` from `contracts/host-stubs.d.ts`; unknown or omitted tab selects the first source view. No application-host service import or Next navigation hook is needed in the workspace/harness. React, lucide-react and Next.js (route wrapper only) are package dependencies. Host CSS tokens are listed in the theme contract.
- No auth session, tenant, transport or persistence interface is consumed by this preview. Production authorization and backend contract remain CONTRACT_MISSING; no ambient declaration is fabricated.

### Physical source inventory
- `components/SuperadminIntegrationsProvidersMain.tsx`
- `config/superadmin_integrations_providers.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_integrations/integrations_providers`.

Observed capabilities: Payment gateways; SMS and WhatsApp; biometric devices; webhooks

- `components/SuperadminIntegrationsProvidersMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_integrations`. Canonical route: `/frontend_superadmin/superadmin_integrations/integrations_providers`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_integrations_providers.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Payment gateways; SMS and WhatsApp; biometric devices; webhooks. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing placeholder UI; provider credentials and gateway contract must not be invented.

## 7. Permissions and Role Rules

Role visibility is Superadmin. Browser checks are not server authorization. BACKEND_ENFORCEMENT_REQUIRED_NOT_VERIFIABLE_FROM_FRONTEND: verify permissions for every operation.

## 8. State Ownership & Architecture Flow

Business artifacts physically reside in this capability folder. Existing React state, mock adapters and any legacy host dependencies are retained; state ownership and sibling firewall require a complete audit.

## 9. Offline, Loading, Empty, and Error States

Physical async route files: none in the original source. NOT_VERIFIED: loading/empty/error/permission/offline/partial states and skeleton stability.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing placeholder UI; provider credentials and gateway contract must not be invented. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminIntegrationsProvidersPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing placeholder UI; provider credentials and gateway contract must not be invented. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminIntegrationsProvidersPreviewHarness.tsx`. Regression test: `tests/SuperadminIntegrationsProvidersPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_integrations/integrations_providers/tests/SuperadminIntegrationsProvidersPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; Route selection is injected through the typed host input; no navigation mock is needed.  No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_integrations/integrations_providers`; register `/frontend_superadmin/superadmin_integrations/integrations_providers`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `148024d0442ab119a28862ff7ef24e3ae6bbbb4a` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_INTEGRATIONS_PROVIDERS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Payment gateways; SMS and WhatsApp; Biometric devices; Webhooks.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Provider configuration, secret handling, connection tests and permissions.
- Added `api/superadmin_integrations_providers.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminIntegrationsProvidersPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved constants/SuperadminIntegrationsProvidersViews.ts to constants/superadmin_integrations_providers_views.constants.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_integrations_providers.url_config.ts (blob 148024d0442ab119a28862ff7ef24e3ae6bbbb4a). Literal route destinations: `/frontend_superadmin/superadmin_integrations`, `/frontend_superadmin/superadmin_integrations/integrations_providers`, `/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=payment`, `/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=sms`, `/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=biometric`, `/frontend_superadmin/superadmin_integrations/integrations_providers?view=workspace&tab=webhooks`.
- Source tab selectors: `payment`, `sms`, `biometric`, `webhooks`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_integrations_providers.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 6; component files: 3; local mock sources: 0; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminIntegrationsProvidersPreviewHarness.tsx (blob 5688868ab8a00f37cd9b2f149a29e4b58b615559); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminIntegrationsProvidersPreviewHarness.test.tsx, tests/SuperadminIntegrationsProvidersViews.test.ts, tests/superadmin_integrations_providers.query_keys.test.ts, tests/superadmin_integrations_providers.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminIntegrationsProvidersLegacyRecords.tsx`
- `components/SuperadminIntegrationsProvidersMain.tsx`
- `components/SuperadminIntegrationsProvidersUnavailable.tsx`

### Local source boundaries
- `api/superadmin_integrations_providers.query_keys.ts`
- `constants/superadmin_integrations_providers_views.constants.ts`
- `hooks/useSuperadminIntegrationsProvidersView.ts`
