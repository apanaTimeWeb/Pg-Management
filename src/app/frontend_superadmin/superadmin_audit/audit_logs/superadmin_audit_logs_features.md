---
feature: "superadmin_audit_logs"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Platform audit and security — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Platform audit and security is part of the Superadmin role. Existing UI evidence: Audit logs; login activity; active sessions; security alerts. Existing audit adapter uses local storage, not a verified server audit trail. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminAuditLogsHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state and archive selection remain unchanged.
- This is a route presentation contract only. Other retained adapters and hooks require independent host dependency review; verified audit events, security operations, authorization and tenant contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `api/superadmin_audit_logs.api.ts`
- `components/SuperadminAuditLogsFilters.tsx`
- `components/SuperadminAuditLogsHeader.tsx`
- `components/SuperadminAuditLogsTimeline.tsx`
- `components/SuperadminAuditLogsMain.tsx`
- `config/superadmin_audit_logs.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminAuditLogsData.ts`
- `loading.tsx`
- `mocks/superadmin_audit_logs_mock_audit_logs.ts`
- `page.tsx`
- `types/superadmin_audit_logs.types.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_audit/audit_logs`.

Observed capabilities: Audit logs; login activity; active sessions; security alerts

- `components/SuperadminAuditLogsFilters.tsx`
- `components/SuperadminAuditLogsHeader.tsx`
- `components/SuperadminAuditLogsTimeline.tsx`
- `components/SuperadminAuditLogsMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_audit`. Canonical route: `/frontend_superadmin/superadmin_audit/audit_logs`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_audit_logs.url_config.ts`. Existing local adapter files: `api/superadmin_audit_logs.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminAuditLogsData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Audit logs; login activity; active sessions; security alerts. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing audit adapter uses local storage, not a verified server audit trail.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing audit adapter uses local storage, not a verified server audit trail. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_audit_logs_mock_audit_logs.ts`. Existing preview test: `tests/SuperadminAuditLogsPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing audit adapter uses local storage, not a verified server audit trail. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminAuditLogsPreviewHarness.tsx`. Regression test: `tests/SuperadminAuditLogsPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_audit/audit_logs/tests/SuperadminAuditLogsPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation. Existing legacy API storage adapter and `@/components/ui/Pagination` remain host dependencies. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_audit/audit_logs`; register `/frontend_superadmin/superadmin_audit/audit_logs`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Residual Batch 13

Legacy audit adapter projects existing known input fields explicitly; generated identity is not caller-overridable and unknown top-level fields are omitted. Local read excludes soft-deleted records. This does not establish actor authenticity, metadata redaction, retention or authoritative audit policy. Regression source authored, not executed.


## Phase 3 Batch 1 — presentation and preview contract repair

The existing audit search now filters only the three source sample events by actor, action and property, with an explicit empty result; security badges explicitly identify samples and table header scopes are supplied. No server search, security assurance or audit authorization claimed. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 4 Batch 1 — production containment

Both local audit operations now reject calls before touching shared storage unless running in a development/test browser. Caller-provided actor and meta remain non-authoritative demo data; no production audit evidence or retention guarantee.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 2 — panel decomposition

The existing four audit tab views now have four capability-owned components: EventsPanel, LoginActivityPanel, ActiveSessionsPanel and SecurityAlertsPanel. Main retains route/selection state and the search draft; events derives the same filtered local sample array; original fixture values and disabled security controls are preserved. Login activity table has its own accessible name and focusable scroll region. Existing tab tests retained and search-draft regression authored. Theme inventory is scoped; all new child dependencies remain within the capability. No runtime or verified service connected.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `ffff0b313f612daec92de2240238f82398c90181` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_AUDIT_LOGS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Audit logs; Login activity; Active sessions; Security alerts.
- Retained adapter evidence: auditApi.write/getAll — mixed historical audit records; read-format reconciliation and retention unverified. Needed authoritative evidence (requirements, not a proposed server schema): Audit actor/event identity, sensitive-field masking, immutable retention and session-revocation contract.
- Added `api/superadmin_audit_logs.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminAuditLogsPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminAuditLogs.types.ts to types/superadmin_audit_logs.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_audit_logs.url_config.ts (blob ffff0b313f612daec92de2240238f82398c90181). Literal route destinations: `/frontend_superadmin/superadmin_audit`, `/frontend_superadmin/superadmin_audit/audit_logs`, `/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=auditLogs`, `/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=loginActivity`, `/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=activeSessions`, `/frontend_superadmin/superadmin_audit/audit_logs?view=workspace&tab=securityAlerts`.
- Source tab selectors: `auditLogs`, `loginActivity`, `activeSessions`, `securityAlerts`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_audit_logs.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_audit_logs.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 15; component files: 10; local mock sources: 1; schemas: 1. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminAuditLogsPreviewHarness.tsx (blob b7120d20bec6cde82a5d183d88f46d0debd084ac); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminAuditLogsLegacyAdapter.test.ts, tests/SuperadminAuditLogsPreviewHarness.test.tsx, tests/superadmin_audit_logs.query_keys.test.ts, tests/superadmin_audit_logs.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminAuditLogsActiveSessionsPanel.tsx`
- `components/SuperadminAuditLogsEventsPanel.tsx`
- `components/SuperadminAuditLogsFilters.tsx`
- `components/SuperadminAuditLogsHeader.tsx`
- `components/SuperadminAuditLogsLegacyRecords.tsx`
- `components/SuperadminAuditLogsLoginActivityPanel.tsx`
- `components/SuperadminAuditLogsMain.tsx`
- `components/SuperadminAuditLogsRouteHost.tsx`
- `components/SuperadminAuditLogsSecurityAlertsPanel.tsx`
- `components/SuperadminAuditLogsTimeline.tsx`

### Local source boundaries
- `api/superadmin_audit_logs.api.ts`
- `api/superadmin_audit_logs.query_keys.ts`
- `hooks/useSuperadminAuditLogsData.ts`
- `schemas/superadmin_audit_logs_legacy_write.schemas.ts`
- `types/superadmin_audit_logs.types.ts`

### A3 targeted behavior and limitations

Mixed legacy audit envelopes and duplicate IDs are now checked before list/append; generated identity collisions are rejected. Legacy Auth/Owners filters match actual ADMIN_LOGIN/OWNER_* fixture actions, and trimmed search is supported. Added two regression cases. Mixed producer event fields and real audit authority remain CONTRACT_MISSING. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

Audit filters and loading skeleton use named radius tokens in place of literal CSS variable wrappers.

A4 current business-source count: 15; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminAuditLogsFilters.tsx` — 13f2ece63382a5f9498487af1d465be535da3b0d
- `loading.tsx` — b06e1e2b89353cb41cd71f7f1ee5de651377bc8b

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Active sessions report three illustrative samples instead of an unsupported live online count; explicit sample notice and masked documentation-range address examples in active sessions, event and login activity panels. Regression source verifies sample count and masked IP.

Candidate source/catalog blob evidence:
- `components/SuperadminAuditLogsActiveSessionsPanel.tsx` — c4b7849b499aea2f19aa48e00b0f68ee4a3a4e01
- `components/SuperadminAuditLogsEventsPanel.tsx` — 3332771c178937ccdb5c50d637c230135bbb019d
- `components/SuperadminAuditLogsLoginActivityPanel.tsx` — b11b8e797b1b03f362c2a1b8cac4f678aa03a97d
- `locales/superadmin_audit_logs_en.json` — e4c224b95a92bfd250d0665f58beb0d1d343190b
- `locales/superadmin_audit_logs_hi.json` — d2bb9c3a8ae7228de065abcb6bfce188f69b1307
- `tests/SuperadminAuditLogsPreviewHarness.test.tsx` — d467c177542c26731e9372b10d1e2a374ba57796

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
