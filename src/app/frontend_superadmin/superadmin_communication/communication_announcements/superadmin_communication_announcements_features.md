---
feature: "superadmin_communication_announcements"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Communications — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Communications is part of the Superadmin role. Existing UI evidence: Announcements; notification templates; delivery logs; provider status. Provider configuration overlaps integrations; delivery contract unverified. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the page passes its first tab value as an explicit optional string. Existing workspace/archive selection is unchanged.
- Workspace and preview accept `SuperadminCommunicationAnnouncementsHostInput` in `contracts/host-stubs.d.ts`. Omitted or empty tab selects the existing default; subsequent input changes synchronize existing local tab state. Explicit unknown tab behavior remains unchanged.
- React, lucide-react and Next.js (route wrapper only) are package dependencies. All 10 original TypeScript/TSX files in this capability were inspected for literal imports: no application-host or sibling business import beyond the removed Next navigation hook. Host CSS tokens remain the theme contract. No real announcement delivery, provider operation or authorization service is asserted; CONTRACT_MISSING.

### Physical source inventory
- `components/SuperadminCommunicationAnnouncementsMain.tsx`
- `config/superadmin_communication_announcements.url_config.ts`
- `page.tsx`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_communication/communication_announcements`.

Observed capabilities: Announcements; notification templates; delivery logs; provider status

- `components/SuperadminCommunicationAnnouncementsMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_communication`. Canonical route: `/frontend_superadmin/superadmin_communication/communication_announcements`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_communication_announcements.url_config.ts`. No module-local backend adapter was present in the migrated source. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

No existing local query hook found in physical inventory. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Announcements; notification templates; delivery logs; provider status. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Provider configuration overlaps integrations; delivery contract unverified.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Provider configuration overlaps integrations; delivery contract unverified. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminCommunicationAnnouncementsPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Provider configuration overlaps integrations; delivery contract unverified. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminCommunicationAnnouncementsPreviewHarness.tsx`. Regression test: `tests/SuperadminCommunicationAnnouncementsPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_communication/communication_announcements/tests/SuperadminCommunicationAnnouncementsPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or existing unavailable-service states; Route selection is injected through the typed host input; no navigation mock is needed.  No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_communication/communication_announcements`; register `/frontend_superadmin/superadmin_communication/communication_announcements`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `8e066d00e7463c2c6181944564f2064a3a562d86` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Announcements; Notification templates; Delivery logs; Provider status.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Announcement audience, templates, delivery channel/provider status and delivery authorization.
- Added `api/superadmin_communication_announcements.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminCommunicationAnnouncementsPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_communication_announcements.url_config.ts (blob 8e066d00e7463c2c6181944564f2064a3a562d86). Literal route destinations: `/frontend_superadmin/superadmin_communication`, `/frontend_superadmin/superadmin_communication/communication_announcements`, `/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=announcements`, `/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=templates`, `/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=logs`, `/frontend_superadmin/superadmin_communication/communication_announcements?view=workspace&tab=providers`.
- Source tab selectors: `announcements`, `templates`, `logs`, `providers`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_communication_announcements.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 8; component files: 7; local mock sources: 0; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminCommunicationAnnouncementsPreviewHarness.tsx (blob 19b54da4624d03acf368b7c0b22916b7b678c8b4); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (3, all NOT_RUN): tests/SuperadminCommunicationAnnouncementsPreviewHarness.test.tsx, tests/superadmin_communication_announcements.query_keys.test.ts, tests/superadmin_communication_announcements.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminCommunicationAnnouncementsAnnouncementsPanel.tsx`
- `components/SuperadminCommunicationAnnouncementsLegacyRecords.tsx`
- `components/SuperadminCommunicationAnnouncementsLogsPanel.tsx`
- `components/SuperadminCommunicationAnnouncementsMain.tsx`
- `components/SuperadminCommunicationAnnouncementsProvidersPanel.tsx`
- `components/SuperadminCommunicationAnnouncementsRouteHost.tsx`
- `components/SuperadminCommunicationAnnouncementsTemplatesPanel.tsx`

### Local source boundaries
- `api/superadmin_communication_announcements.query_keys.ts`

## Closure A5/A6 — combined residual static checkpoint

Expired announcement uses semantic page background; delivery-log table uses named divider, accessible name, redacted example recipient literals and explicit sample notice. No delivery or sending contract added.

Candidate source/catalog blob evidence:
- `components/SuperadminCommunicationAnnouncementsAnnouncementsPanel.tsx` — 69318e8d9b9fefef62b7f04bf9d69af7eecab638
- `components/SuperadminCommunicationAnnouncementsLogsPanel.tsx` — 43591a70840f664cab5d7b746d68a1b37e21f198
- `locales/superadmin_communication_announcements_en.json` — 5cc3e626f247435552cde0c26e265efd730cd6a4
- `locales/superadmin_communication_announcements_hi.json` — 89f1d291daa7b332004109fd6e0f6b569f85a898
- `tests/SuperadminCommunicationAnnouncementsPreviewHarness.test.tsx` — 4b02f18303c2acbae905b145b63a90cf782e5790

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
