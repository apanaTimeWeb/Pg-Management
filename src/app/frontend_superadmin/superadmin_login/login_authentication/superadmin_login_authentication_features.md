---
feature: "superadmin_login_authentication"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Superadmin authentication — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Superadmin authentication is part of the Superadmin role. Existing UI evidence: Sign in; role visibility guard; session; logout coordination. Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- `SuperadminLoginAuthenticationHostInput` in `contracts/host-stubs.d.ts` defines the actual synchronous demonstration sign-in input `{ email: string; password: string }`, a void callback that may throw, an explicit dashboard destination, an onNavigate callback, and a ReactNode theme control. The client route host is the only workspace composition point importing the existing browser-storage adapter, session writer, Next router and shared ThemeToggle. The role guard and retained adapter/utilities still require a separate security/portability audit.
- The standalone preview injects a fail-closed sign-in function and explicit navigation callback; it neither reads nor writes browser credentials or sessions. The live route preserves the existing demonstration flow and warning. Production auth, server sessions, tenant scope, credential security and authorization are CONTRACT_MISSING; existing browser persistence remains P0. This is not a verified server authentication contract.

### Physical source inventory
- `api/superadmin_login_authentication.api.ts`
- `components/SuperadminLoginAuthenticationGuard.tsx`
- `config/superadmin_login_authentication.url_config.ts`
- `error.tsx`
- `loading.tsx`
- `page.tsx`
- `utils/SuperadminLoginAuthenticationGuards.ts`
- `utils/SuperadminLoginAuthenticationSession.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_login/login_authentication`.

Observed capabilities: Sign in; role visibility guard; session; logout coordination

- `components/SuperadminLoginAuthenticationGuard.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_login`. Canonical route: `/frontend_superadmin/superadmin_login/login_authentication`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_login_authentication.url_config.ts`. Existing local adapter files: `api/superadmin_login_authentication.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Sign in; role visibility guard; session; logout coordination. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminLoginAuthenticationPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminLoginAuthenticationPreviewHarness.tsx`. Regression test: `tests/SuperadminLoginAuthenticationPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_login/login_authentication/tests/SuperadminLoginAuthenticationPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; The preview receives explicit fail-closed sign-in and navigation dependencies. Host injects dashboard destination via `contracts/SuperadminLoginAuthenticationNavigation.ts`; the test stubs the legacy sign-in adapter, session writer and global ThemeToggle and does not use real credentials. Production source still uses global CSS, ThemeToggle, and browser storage; not secure production authentication. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_login/login_authentication`; register `/frontend_superadmin/superadmin_login/login_authentication`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Batch 6 local identity containment

Existing SessionUser fields now undergo Zod shape validation before display/session use; corrupt/incomplete data returns null, unknown fields are stripped, and legacy tenant role normalization remains. Both existing session reads share the parser. The login host no longer writes the same session twice. Browser plaintext password mutation is disabled pending a verified server service. This retains the existing demonstration login only, not a secure authentication/authorization mechanism. P0 server authentication, tenant authorization and credential storage remain unresolved. Regression tests authored, not executed.


## Residual Batch 11

Existing email/password demonstration form migrated to RHF/Zod, field labels/errors and password reset on submission completion added; removed source suppression. Preview remains fail closed. Existing browser credentials and client-controlled session remain P0, not production authentication. Regression source updated, not executed.


## Residual Batch 12

The role host and guard now observe the same validated demonstration session snapshot via subscription, including same-adapter writes, relevant storage events and focus. No stale route-only visibility decision is retained. This remains client-controlled identity and does not establish server authentication or query-cache isolation. Regression source added and expanded, not executed.


## Residual Batch 13

Demonstration login adapter only selects active non-deleted Superadmin identities and refuses foreign expectedRole; currentUser filters to this role. Role host uses a separate query cache lifetime keyed by parsed session snapshot. Plaintext shared browser credentials and client claims remain P0, not trusted authentication. External consumers and actual host lifecycle remain unverified. Regression source updated, not executed.


## Phase 3 — first portability repair

Home navigation is now a host-injected optional ReactNode with a native anchor fallback. The actual route host retains the original Next Link to /, while the preview supplies an anchor routed through the existing navigation callback. The isolated login form no longer imports next/link. No change to authentication semantics, session storage, permissions, routes or server service. Regression source added, unexecuted. Full role guard/adapter portability and production authentication remain open.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

Local demonstration login now validates malformed direct calls with the existing credential schema before storage read. Existing role check, password and normalized email lookup semantics retained; plaintext local credential storage and backend-authoritative session remain unresolved. Regression source authored; not executed.


## Phase 4 Batch 1 — production containment

Production and non-browser demo sign-in/session writes are unavailable. Production session reads/subscriptions do not touch browser storage, the role guard never mounts privileged children from a demo session, and explicit sign-out can still remove the local session. Foreign-role writes, ambiguous active normalized identities and whitespace-only identity fields are rejected; normalized snapshots expose only validated display fields. Development/test compatibility with existing stored foreign identities and tenant-to-student parsing retained. Server authorization is not established; no real secrets or users may be used in this demo. Role layout excludes the shell from signed-out login and uses opaque identity fields rather than names/email for cache lifetime.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `843a42490a587e4a6c225ceb9fed3dcf9935aaee` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_LOGIN_AUTHENTICATION_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: authApi.login/logout/currentUser/changePassword — development/test local demo; password change and production sign-in blocked. Needed authoritative evidence (requirements, not a proposed server schema): Verified session, credential/CSRF policy, token lifecycle and authorization.
- Added `api/superadmin_login_authentication.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminLoginAuthenticationPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_login_authentication.url_config.ts (blob 843a42490a587e4a6c225ceb9fed3dcf9935aaee). Literal route destinations: `/frontend_superadmin/superadmin_login`, `/frontend_superadmin/superadmin_login/login_authentication`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_login_authentication.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_login_authentication.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 10; component files: 3; local mock sources: 0; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminLoginAuthenticationPreviewHarness.tsx (blob bc6b7b4bc8ee578e0be079af829bf709388dfddc); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (5, all NOT_RUN): tests/SuperadminLoginAuthenticationGuard.test.tsx, tests/SuperadminLoginAuthenticationPreviewHarness.test.tsx, tests/SuperadminLoginAuthenticationSessionSafety.test.ts, tests/superadmin_login_authentication.query_keys.test.ts, tests/superadmin_login_authentication.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminLoginAuthenticationGuard.tsx`
- `components/SuperadminLoginAuthenticationMain.tsx`
- `components/SuperadminLoginAuthenticationRouteHost.tsx`

### Local source boundaries
- `api/superadmin_login_authentication.api.ts`
- `api/superadmin_login_authentication.query_keys.ts`
- `hooks/useSuperadminLoginAuthenticationSession.ts`
- `schemas/superadmin_login_authentication_credentials.schemas.ts`
- `schemas/superadmin_login_authentication_session.schemas.ts`
- `utils/SuperadminLoginAuthenticationGuards.ts`
- `utils/SuperadminLoginAuthenticationSession.ts`

### A3 targeted behavior and limitations

The demo sign-in adapter rejects malformed user collection envelopes and duplicate identity keys before session writes. Added regression source. Production sign-in remains fail-closed; server authentication not established. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

Four input/feedback/button radius expressions use the host rounded-sm token. Existing session controls and validation unchanged.

A4 current business-source count: 10; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminLoginAuthenticationMain.tsx` — 6b877c0afae5811cf89fa82304646efbf4c7fcbf

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.
