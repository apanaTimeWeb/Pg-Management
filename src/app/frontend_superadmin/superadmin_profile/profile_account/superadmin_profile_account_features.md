---
feature: "superadmin_profile_account"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Personal profile — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Personal profile is part of the Superadmin role. Existing UI evidence: Personal information; security and 2FA; personal sessions; notification preferences. Personal account and platform-wide audit sessions must remain separate. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; it passes the first tab value as an optional string. The workspace retains its existing presentation identity context, with `SuperadminProfileIdentity = { name?: string; email?: string } | null`. `SuperadminProfileAccountHostInput` in `contracts/host-stubs.d.ts` binds that actual identity and optional tab at the presentation boundary.
- The preview provides fixture identity and route input explicitly, with no Next navigation shim or session storage access. The role host continues to provide the identity context. This is read-only display data, not a verified session/tenant/auth contract. Save/password/session/notification services remain CONTRACT_MISSING. Theme tokens remain the host CSS contract.

### Physical source inventory
- `components/SuperadminProfileAccountHost.tsx`
- `config/superadmin_profile_account.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_profile/profile_account`.

Observed capabilities: Personal information; security and 2FA; personal sessions; notification preferences

- `components/SuperadminProfileAccountHost.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_profile`. Canonical route: `/frontend_superadmin/superadmin_profile/profile_account`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_profile_account.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Personal information; security and 2FA; personal sessions; notification preferences. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Personal account and platform-wide audit sessions must remain separate.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Personal account and platform-wide audit sessions must remain separate. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminProfileAccountPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Personal account and platform-wide audit sessions must remain separate. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminProfileAccountPreviewHarness.tsx`. Regression test: `tests/SuperadminProfileAccountPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_profile/profile_account/tests/SuperadminProfileAccountPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; The preview injects the route input explicitly and supplies the existing presentation identity provider. Presentation identity is injected through `contracts/SuperadminProfileIdentity.tsx`, without direct login-module dependency. It grants no authorization. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_profile/profile_account`; register `/frontend_superadmin/superadmin_profile/profile_account`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Phase 2 identity isolation
The role host injects optional name/email via `contracts/SuperadminProfileIdentity.tsx`. This is a presentation-only contract, not a backend permission or authentication guarantee. The profile wrapper no longer imports login business/session utilities. The local identity test is authored; execution and standalone compilation remain NOT_VERIFIED. The mobile number sample is a placeholder, not a claimed account value.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `044cb91878ae7a129521f3023c215502b4da5ee6` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_PROFILE_ACCOUNT_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Verified profile identity, password/session and notification permissions.
- Added `api/superadmin_profile_account.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminProfileAccountPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_profile_account.url_config.ts (blob 044cb91878ae7a129521f3023c215502b4da5ee6). Literal route destinations: `/frontend_superadmin/superadmin_profile`, `/frontend_superadmin/superadmin_profile/profile_account`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_profile_account.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 7; component files: 6; local mock sources: 0; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminProfileAccountPreviewHarness.tsx (blob b86dd0728824f0b31ddc2dcb7694030f21999bb9); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminProfileAccountPreviewHarness.test.tsx, tests/SuperadminProfileIdentity.test.tsx, tests/superadmin_profile_account.query_keys.test.ts, tests/superadmin_profile_account.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminProfileAccountHost.tsx`
- `components/SuperadminProfileAccountMain.tsx`
- `components/SuperadminProfileAccountNotificationsPanel.tsx`
- `components/SuperadminProfileAccountPersonalPanel.tsx`
- `components/SuperadminProfileAccountSecurityPanel.tsx`
- `components/SuperadminProfileAccountSessionsPanel.tsx`

### Local source boundaries
- `api/superadmin_profile_account.query_keys.ts`

## Closure A5/A6 — combined residual static checkpoint

Local personal/notification drafts are resettable, guarded on unload, and require explicit discard before local tab changes. Profile/password/session backend remains unverified; external route/session prop changes retain prior behavior. Session displays use masked example IPs.

Candidate source/catalog blob evidence:
- `components/SuperadminProfileAccountHost.tsx` — bfe714d4c6f787eb66541e6ca81279ead97b148f
- `components/SuperadminProfileAccountNotificationsPanel.tsx` — a976a653be65eb65d05385480bc04ab29530bcfe
- `components/SuperadminProfileAccountPersonalPanel.tsx` — ba90319708b5392e4c747719aa1cf3c456a04ac2
- `components/SuperadminProfileAccountSessionsPanel.tsx` — ba40000198e78a342bf89f70c699f81f7a364c56
- `locales/superadmin_profile_account_en.json` — 7131ce2d6d1361fd0280e823716852b425d1adc9
- `locales/superadmin_profile_account_hi.json` — 4c6155f4a7dc87ac631802b62ec2805564f78f5a
- `tests/SuperadminProfileAccountPreviewHarness.test.tsx` — 8b72ed0d00040eea13a6fd78c512315ddbf4ee09

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
