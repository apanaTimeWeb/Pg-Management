---
feature: "superadmin_tickets_helpdesk"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Support helpdesk — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Support helpdesk is part of the Superadmin role. Existing UI evidence: Ticket list; categories/status filters; detail; creation and actions. Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- The workspace has no direct application-host import. `SuperadminTicketsHelpdeskPreviewInput` in `contracts/host-stubs.d.ts` declares the existing sample ticket and metric shapes. Workspace and preview accept those optional display fixtures; omitted values keep the original demonstration, and an explicitly empty ticket list is not replaced by defaults. Selected record state uses the source-backed sample record type.
- This is not a ticket service or DTO contract. Existing detail thread, contact information and metadata are static demonstration content and not verified per-record data; that reconciliation remains open. Legacy API/hook dependencies, actual ticket lifecycle, server authorization, tenant scope and persistence remain unresolved. No new mutation or transport is invented. Theme tokens remain host CSS.

### Physical source inventory
- `api/superadmin_tickets_helpdesk.api.ts`
- `components/SuperadminTicketsHelpdeskCreateModal.tsx`
- `components/SuperadminTicketsHelpdeskHeader.tsx`
- `components/SuperadminTicketsHelpdeskTable.tsx`
- `components/SuperadminTicketsHelpdeskMain.tsx`
- `config/superadmin_tickets_helpdesk.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminTicketsHelpdeskActions.ts`
- `hooks/useSuperadminTicketsHelpdeskData.ts`
- `loading.tsx`
- `mocks/superadmin_tickets_helpdesk_mock_owners.ts`
- `mocks/superadmin_tickets_helpdesk_mock_tickets.ts`
- `page.tsx`
- `types/superadmin_tickets_helpdesk.types.ts`
- `constants/superadmin_tickets_helpdesk.constants.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_tickets/tickets_helpdesk`.

Observed capabilities: Ticket list; categories/status filters; detail; creation and actions

- `components/SuperadminTicketsHelpdeskCreateModal.tsx`
- `components/SuperadminTicketsHelpdeskHeader.tsx`
- `components/SuperadminTicketsHelpdeskTable.tsx`
- `components/SuperadminTicketsHelpdeskMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_tickets`. Canonical route: `/frontend_superadmin/superadmin_tickets/tickets_helpdesk`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_tickets_helpdesk.url_config.ts`. Existing local adapter files: `api/superadmin_tickets_helpdesk.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminTicketsHelpdeskActions.ts`, `hooks/useSuperadminTicketsHelpdeskData.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Ticket list; categories/status filters; detail; creation and actions. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: `mocks/superadmin_tickets_helpdesk_mock_owners.ts`, `mocks/superadmin_tickets_helpdesk_mock_tickets.ts`. Existing preview test: `tests/SuperadminTicketsHelpdeskPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Existing local ticket adapter and UI; backend lifecycle and retention contracts unverified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminTicketsHelpdeskPreviewHarness.tsx`. Regression test: `tests/SuperadminTicketsHelpdeskPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/tests/SuperadminTicketsHelpdeskPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; no framework routing stub is required. Existing legacy storage adapter, generic status badge and pagination remain host dependencies. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk`; register `/frontend_superadmin/superadmin_tickets/tickets_helpdesk`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


### Batch 5 detail consistency repair

The extracted `SuperadminTicketsHelpdeskPreviewDetail` renders the selected record's identity, status, priority and category. The original payment conversation is displayed only for the original default TKT-1042 sample; other and injected records have an explicit missing-thread state. Unverified contact data and assignment are not substituted. Reply, metadata writes, and attachments remain unavailable; original conversation remains preserved for its source fixture. Regression tests authored, not executed. The workspace no longer carries ts-nocheck; compiler validation remains deferred.


## Residual Batch 8 — legacy form/action boundary

Existing local draft constraints are validated using a capability-owned Zod schema at the action boundary; unsuccessful local writes are reported, and form labels are associated with controls. Explicit local demonstration notice retained. This does not establish React Hook Form migration, full modal keyboard/focus behavior, or a verified server mutation. See role repair ledger for exact commits and static evidence. Regression coverage authored, not executed.


## Residual Batch 10

Legacy create-ticket form migrated to RHF/Zod with existing priority and required-field constraints, local preview owner membership check, native modal and validated draft callback. Action hook retains event entry point; no live persistence or authorization. Regression source authored, not executed.


## Residual Batch 12

Legacy list excludes soft-deleted tickets and status updates fail for deleted/missing records. Existing status union and browser demonstration persistence retained. No authoritative ticket lifecycle or tenant isolation asserted. Regression source expanded, not executed.


## Phase 3 Batch 1 — presentation and preview contract repair

Selected detail is reconciled by ID against current supplied ticket records; removing the record clears detail, and replacing an existing record refreshes display. Empty KPI input now renders an honest status; table header scopes and static semantic hover styling added. No ticket writes, thread data or permission policy inferred. Regression source updated; execution DEFERRED_TO_HOST_RUNTIME. External backend contracts and full portability remain unverified.


## Phase 3 Batch 2 — standalone preview repair

Harness now selects ACTIVE_RECORDS (existing input/default fixtures) or EMPTY_DATA (explicit empty tickets and metrics). Changing scenario resets selection without a live request. No fabricated HTTP responses.

The preview's reachable literal repository import closure was statically inspected. No external repository source import remains in that closure. Tests authored, execution DEFERRED_TO_HOST_RUNTIME. Full folder portability, transport parity and host runtime integration remain unverified.


## Phase 4 Batch 1 — production containment

List/seed/create/update reject production and non-browser use before shared storage. Development/test local demonstration semantics retained; no production ticket authorization, ownership or lifecycle contract.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `9b1b4525a1c4bba37ec65c70d442dd11f8de5029` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_TICKETS_HELPDESK_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: ticketsApi.listTickets/createTicketOnBehalf/updateTicketStatus — local record lifecycle, no authoritative transition matrix. Needed authoritative evidence (requirements, not a proposed server schema): Ticket identity, ownership/assignment, priority and status transitions, retention.
- Added `api/superadmin_tickets_helpdesk.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminTicketsHelpdeskPreviewHarness.tsx`: local ACTIVE_RECORDS / EMPTY_DATA switch now uses capability-owned mocks/scenarios registry; NOT MSW. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — legacy fixture type-check enablement

Removed legacy file-wide `@ts-nocheck` from capability-owned fixture literals, preserving data and export names. These inferred fixtures are not verified API DTOs. No compiler or runner executed; type-check results deferred.


## Closure A1 — canonical source naming

- Moved types/SuperadminTicketsHelpdesk.types.ts to types/superadmin_tickets_helpdesk.types.ts; direct owning imports updated, exported names and data preserved.
- Moved utils/SuperadminTicketsHelpdesk.constants.ts to constants/superadmin_tickets_helpdesk.constants.ts; direct owning imports updated, exported names and data preserved.
- Moved types/SuperadminTicketsHelpdeskPreviewDetail.types.ts to types/superadmin_tickets_helpdesk_preview_detail.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.


## Closure A1 — local presentation dependency

Replaced the host-wide business status registry with an owning legacy status badge retaining its exact existing mapping and markup. Generic host Pagination remains an explicit dependency. Unknown status fallback and existing visual semantics preserved, including legacy In Progress neutral mapping where applicable; semantic redesign deferred to A2/authoritative contract. Regression source authored, not executed.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_tickets_helpdesk.url_config.ts (blob 9b1b4525a1c4bba37ec65c70d442dd11f8de5029). Literal route destinations: `/frontend_superadmin/superadmin_tickets`, `/frontend_superadmin/superadmin_tickets/tickets_helpdesk`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_tickets_helpdesk.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_tickets_helpdesk.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 16; component files: 7; local mock sources: 3; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminTicketsHelpdeskPreviewHarness.tsx (blob 317ea90f81208ba6e8a3f6f4bf53452f80d1632f); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (8, all NOT_RUN): tests/SuperadminHelpdeskPreview.test.tsx, tests/SuperadminTicketsHelpdeskLegacyAdapter.test.ts, tests/SuperadminTicketsHelpdeskLegacyDraft.test.ts, tests/SuperadminTicketsHelpdeskLegacyModal.test.tsx, tests/SuperadminTicketsHelpdeskLegacyPresentation.test.tsx, tests/SuperadminTicketsHelpdeskPreviewHarness.test.tsx, tests/superadmin_tickets_helpdesk.query_keys.test.ts, tests/superadmin_tickets_helpdesk.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminTicketsHelpdeskCreateModal.tsx`
- `components/SuperadminTicketsHelpdeskHeader.tsx`
- `components/SuperadminTicketsHelpdeskLegacyRecords.tsx`
- `components/SuperadminTicketsHelpdeskLegacyStatusBadge.tsx`
- `components/SuperadminTicketsHelpdeskMain.tsx`
- `components/SuperadminTicketsHelpdeskPreviewDetail.tsx`
- `components/SuperadminTicketsHelpdeskTable.tsx`

### Local source boundaries
- `api/superadmin_tickets_helpdesk.api.ts`
- `api/superadmin_tickets_helpdesk.query_keys.ts`
- `constants/superadmin_tickets_helpdesk.constants.ts`
- `hooks/useSuperadminTicketsHelpdeskActions.ts`
- `hooks/useSuperadminTicketsHelpdeskData.ts`
- `schemas/superadmin_tickets_helpdesk_legacy_draft.schemas.ts`
- `schemas/superadmin_tickets_helpdesk_stored_record.schemas.ts`
- `types/superadmin_tickets_helpdesk.types.ts`
- `types/superadmin_tickets_helpdesk_preview_detail.types.ts`

### A3 targeted behavior and limitations

Initial demo seed records are validated as a whole before first insert, including generated ID uniqueness. Local notifications have stable IDs. Added seed collision regression source; sequential writes and real lifecycle authority remain unresolved. Tests are NOT_RUN.

## Closure A4 — residual source checkpoint

Legacy badge/table use named radius, divider and hover tokens; lifecycle and persistence contracts unchanged.

A4 current business-source count: 16; all existing route/config/contract paths unchanged. Changed source/catalog blob evidence:
- `components/SuperadminTicketsHelpdeskLegacyStatusBadge.tsx` — b1aa69a1ae682c0ab2a2c70e350748244c3fb7a0
- `components/SuperadminTicketsHelpdeskTable.tsx` — a1433dbb2444ae4875505a3ee6ad5ba1a5c98283

Tests are source only, NOT_RUN. Previous unresolved findings retain their classifications; this is not release certification.

## Closure A5/A6 — combined residual static checkpoint

Ticket modal guards dirty close/Escape, includes explicit keep/discard and dirty-only unload protection. Existing owner validation and submit behavior unchanged. No server lifecycle or external router guard inferred.

Candidate source/catalog blob evidence:
- `components/SuperadminTicketsHelpdeskCreateModal.tsx` — 99f62f6fe61d69cf65ff9ca537bb7101fb7b1d84
- `locales/superadmin_tickets_helpdesk_en.json` — 0e9a25b3e569e16a67e7ac6d7d56f68a57d4c068
- `locales/superadmin_tickets_helpdesk_hi.json` — 7c4d55ea7c8b7f56c42bf145f34008681674658a
- `tests/SuperadminTicketsHelpdeskLegacyModal.test.tsx` — e0d12c4086566fcbf3d0fe02ddebb337ff4e88e2

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
