---
feature: "superadmin_settings_configuration"
owner_role: "superadmin"
module_version: 1
api_contract_source: "existing-source; external-contract-not-verified"
last_verified_date: "2026-12-07"
last_verified_commit: "7035324dd12f974e32452e3ad3aae80348fa9987"
documentation_status: "bounded-static-inventory; contract-missing"
portability_score: "NOT_VERIFIED/8"
---

# Platform settings — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Platform settings is part of the Superadmin role. Existing UI evidence: Platform defaults; PG settings; notification rules; security policy; storage. Legacy settings adapter includes browser-storage import/export; unsafe for production. This structural checkpoint preserves existing source rather than claiming completed business behavior. Other role domains and unrelated mutation lifecycles are out of scope.

### Approved External Dependencies & Expected Host Contract

- Next.js page receives `searchParams: Promise<Record<string, string | string[] | undefined>>`; the first tab value is passed as an optional string. `SuperadminSettingsConfigurationHostInput` in `contracts/host-stubs.d.ts` is consumed by the workspace and preview. Existing default, local tab state and archive selection remain unchanged.
- This is a route presentation contract only. Other retained adapters and hooks require independent host dependency review; verified settings, notification, security policy, authorization and persistence contracts remain CONTRACT_MISSING. Theme tokens are supplied by host CSS. No API or authentication ambient declaration is fabricated.

### Physical source inventory
- `api/superadmin_settings_configuration.api.ts`
- `components/SuperadminSettingsConfigurationDataSync.tsx`
- `components/SuperadminSettingsConfigurationForm.tsx`
- `components/SuperadminSettingsConfigurationHeader.tsx`
- `components/SuperadminSettingsConfigurationMain.tsx`
- `config/superadmin_settings_configuration.url_config.ts`
- `error.tsx`
- `hooks/useSuperadminSettingsConfigurationData.ts`
- `hooks/useSuperadminSettingsConfigurationDataSync.ts`
- `loading.tsx`
- `page.tsx`
- `types/superadmin_settings_configuration.types.ts`

## 2. Screen Inventory & Component Responsibility Map

Route: `/frontend_superadmin/superadmin_settings/settings_configuration`.

Observed capabilities: Platform defaults; PG settings; notification rules; security policy; storage

- `components/SuperadminSettingsConfigurationDataSync.tsx`
- `components/SuperadminSettingsConfigurationForm.tsx`
- `components/SuperadminSettingsConfigurationHeader.tsx`
- `components/SuperadminSettingsConfigurationMain.tsx`
Status: NOT_VERIFIED for end-to-end operation.

## 3. Navigation Contract & User Flows

Domain entry: `/frontend_superadmin/superadmin_settings`. Canonical route: `/frontend_superadmin/superadmin_settings/settings_configuration`. Existing query parameters are preserved on domain redirects. Existing tabs remain in their source-preserved screen pending independent lifecycle qualification.

## 4. API Contract & UI Data Requirements

Canonical route contract: `config/superadmin_settings_configuration.url_config.ts`. Existing local adapter files: `api/superadmin_settings_configuration.api.ts`. CONTRACT_MISSING: verified external request/response contracts and backend authorization. Do not treat a local adapter or a placeholder host endpoint as verified REST.

## 5. Query Key Registry & Server State

Existing hooks: `hooks/useSuperadminSettingsConfigurationData.ts`, `hooks/useSuperadminSettingsConfigurationDataSync.ts`. NOT_VERIFIED: tenant-scoped TanStack Query v5 registry and query cache isolation.

## 6. Mutation Inventory & Lifecycle Operations

Observed user operations: Platform defaults; PG settings; notification rules; security policy; storage. NOT_VERIFIED: actual persistence, idempotency keys, validation, retries and authoritative mutation results. Legacy settings adapter includes browser-storage import/export; unsafe for production.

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

Previous source locations are recorded in the role migration ledger. Preserve old URLs and existing source. Legacy settings adapter includes browser-storage import/export; unsafe for production. Do not introduce a parallel business implementation.

## 16. Test Coverage Map & Quality Gates

Existing fixture files: none. Existing preview test: `tests/SuperadminSettingsConfigurationPreviewHarness.test.tsx` (authored, unexecuted). Runtime tests, MSW parity and regressions are not verified.

## 17. Architecture Exceptions (ADRs)

Temporary source-preserving grouping and legacy naming are not approved release exceptions. Independent tab qualification, existing page/main-component reconciliation and host contract migration remain open. Human approval is required for any lasting deviation.

## 18. Known Contract Gaps & Bug Log

Legacy settings adapter includes browser-storage import/export; unsafe for production. See role RE_AUDIT_CHECKLIST_RESULT.md for open architecture and host blockers.

## 19. Rule Compliance Checklist

VERIFIED: capability directory at depth 1 and role-level source placement. NOT_VERIFIED: full 35+ rule checklist, file-name/export matching, micro-modularization, sibling firewall, security, accessibility, API contracts and behavioral tests. No PASS claim.

## 20. Standalone Run, Mock & Test Harness

Current module-local RTL preview: `tests/harness/SuperadminSettingsConfigurationPreviewHarness.tsx`. Regression test: `tests/SuperadminSettingsConfigurationPreviewHarness.test.tsx`. Run `npm run test -- src/app/frontend_superadmin/superadmin_settings/settings_configuration/tests/SuperadminSettingsConfigurationPreviewHarness.test.tsx` from the repository root after installing dependencies. Preview uses existing source records and/or unavailable-service states; Route input is explicit; the preview test no longer mocks Next navigation. Legacy storage adapter remains a host dependency. No invented transport response, authentication, or mutation is asserted. Browser bootstrap, isolated dependency installation/compilation, authoritative transport contract and MSW parity (ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, UNAUTHORIZED_401, NETWORK_TIMEOUT where applicable) are NOT_VERIFIED. Test authored, not executed.

## 21. Module Portability & Host Integration Guide

Transfer folder `src/app/frontend_superadmin/superadmin_settings/settings_configuration`; register `/frontend_superadmin/superadmin_settings/settings_configuration`; verify host interfaces and route configs; run standalone/mock and backend integration verification. Current portability is NOT_VERIFIED; copying alone is not a guarantee.

## 22. Deliverables & Version History

2026-12-07: source-preserving directory migration. Portability score: NOT_VERIFIED / 8. No release or final ZIP claim.


## Static decomposition checkpoint — 2026-12-07

Source checkpoint `d8e14a87ee14ba7841a75f3412777c62c826a0f4`: 14 executable business files. Existing preview JSX now lives in the following capability-owned sections (no new server contract):
- `components/SuperadminSettingsConfigurationNotificationsPreview.tsx`
- `components/SuperadminSettingsConfigurationPgDefaultsPreview.tsx`
- `components/SuperadminSettingsConfigurationPlatformPreview.tsx`
- `components/SuperadminSettingsConfigurationSecurityPreview.tsx`
- `components/SuperadminSettingsConfigurationStoragePreview.tsx`

This user-approved static-only continuation does not execute runtime tests or build. The local preview harness remains, while complete standalone host contracts, canonical MSW transport coverage and backend lifecycle alignment are not established. See role-level PHASE_2_STATIC_HANDOFF.md for measured evidence and outstanding source findings.


## Batch 6 security containment

The legacy whole-browser backup/restore surface exposed all `spg_` storage entries, including session and potentially credentials or other tenant records. Export now throws an explicit unavailable-service error and import returns false without parsing or modifying storage. Legacy handler signatures remain for existing callers, but no file access, raw confirmation or download is performed. Both controls are visible and disabled. This intentionally disables unsafe legacy behavior, not a replacement backup service; verified server-scoped backup/restore remains CONTRACT_MISSING. The existing settings read/write adapter remains a separate P0 persistence finding. Regression tests authored, not executed.


## Residual Batch 8 — legacy form/action boundary

Existing local draft constraints are validated using a capability-owned Zod schema at the action boundary; unsuccessful local writes are reported, and form labels are associated with controls. Explicit local demonstration notice retained. This does not establish React Hook Form migration, full modal keyboard/focus behavior, or a verified server mutation. See role repair ledger for exact commits and static evidence. Regression coverage authored, not executed.


## Residual Batch 10

Legacy settings form uses RHF/Zod and passes only validated draft fields; action hook accepts draft or previous event entry point. Existing browser-local write boundary remains a P0 finding, not platform policy enforcement. Regression source authored, not executed.


## Residual Batch 11

Legacy settings adapter rejects empty, undefined, invalid and unknown update fields before storage reads or writes using existing draft schema. Existing local persistence is not platform policy enforcement. Regression source authored, not executed.


## Residual Batch 13

Legacy settings adapter selects non-deleted record, refuses deleted-only data rather than recreating the singleton, retains original key and empty-store defaults. Existing local storage and audit remain non-authoritative. Regression source expanded, not executed.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

The local settings adapter reports a specific partial-write error containing the updated local record if the subsequent audit insert fails. Legacy action hook reflects that record and reports the audit failure. No atomic transaction, rollback or server policy guarantee; the main preview remains read-only. Regression source authored; not executed.


## Phase 4 Batch 1 — production containment

Get/seed and update reject production and non-browser use before shared storage; existing backup export/import remain fail-closed in all environments. Development/test singleton and partial audit behavior retained; no server policy or atomic transaction.
Regression source authored, not executed. The NODE_ENV restriction is build-mode containment, not authentication or tenant enforcement; development/test browser persistence remains an original-rule violation and must not contain real business data. The explicit restriction on production demo behavior is a security decision, not a server replacement.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `c8c8f48199f25ee9bb8df02dbcbf1238b84a177a` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_SETTINGS_CONFIGURATION_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained; source views: Platform settings; Default PG settings; Notification rules; Security policy; File and storage.
- Retained adapter evidence: settingsApi.getSettings/updateSettings/exportDatabase/importDatabase — local singleton; backup import/export blocked. Needed authoritative evidence (requirements, not a proposed server schema): Settings identity, allowed changes, audit atomicity, backup authorization.
- Added `api/superadmin_settings_configuration.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminSettingsConfigurationPreviewHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminSettingsConfiguration.types.ts to types/superadmin_settings_configuration.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_settings_configuration.url_config.ts (blob c8c8f48199f25ee9bb8df02dbcbf1238b84a177a). Literal route destinations: `/frontend_superadmin/superadmin_settings`, `/frontend_superadmin/superadmin_settings/settings_configuration`, `/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=platform`, `/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=pg`, `/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=notifications`, `/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=security`, `/frontend_superadmin/superadmin_settings/settings_configuration?view=workspace&tab=storage`.
- Source tab selectors: `platform`, `pg`, `notifications`, `security`, `storage`. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. Retained local adapter(s): api/superadmin_settings_configuration.api.ts. Not verified HTTP transport.
- Reserved cache registry: api/superadmin_settings_configuration.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 18; component files: 11; local mock sources: 0; schemas: 2. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminSettingsConfigurationPreviewHarness.tsx (blob 1234673682d96c936d3e8b72f776efe3c017b11d); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (7, all NOT_RUN): tests/SuperadminSettingsConfigurationBackupSafety.test.tsx, tests/SuperadminSettingsConfigurationLegacyAdapter.test.ts, tests/SuperadminSettingsConfigurationLegacyDraft.test.ts, tests/SuperadminSettingsConfigurationLegacyForm.test.tsx, tests/SuperadminSettingsConfigurationPreviewHarness.test.tsx, tests/superadmin_settings_configuration.query_keys.test.ts, tests/superadmin_settings_configuration.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminSettingsConfigurationDataSync.tsx`
- `components/SuperadminSettingsConfigurationForm.tsx`
- `components/SuperadminSettingsConfigurationHeader.tsx`
- `components/SuperadminSettingsConfigurationLegacyRecords.tsx`
- `components/SuperadminSettingsConfigurationMain.tsx`
- `components/SuperadminSettingsConfigurationNotificationsPreview.tsx`
- `components/SuperadminSettingsConfigurationPgDefaultsPreview.tsx`
- `components/SuperadminSettingsConfigurationPlatformPreview.tsx`
- `components/SuperadminSettingsConfigurationRouteHost.tsx`
- `components/SuperadminSettingsConfigurationSecurityPreview.tsx`
- `components/SuperadminSettingsConfigurationStoragePreview.tsx`

### Local source boundaries
- `api/superadmin_settings_configuration.api.ts`
- `api/superadmin_settings_configuration.query_keys.ts`
- `hooks/useSuperadminSettingsConfigurationData.ts`
- `hooks/useSuperadminSettingsConfigurationDataSync.ts`
- `schemas/superadmin_settings_configuration_legacy_draft.schemas.ts`
- `schemas/superadmin_settings_configuration_stored_record.schemas.ts`
- `types/superadmin_settings_configuration.types.ts`

### A3 targeted behavior and limitations

Existing local read, save and backup/restore notifications have stable capability-local IDs. Host toast wrapper, backup authorization and transactional service remain unavailable. Tests are NOT_RUN.

## Closure A5/A6 — combined residual static checkpoint

Legacy local settings form gets dirty-only unload protection and explicit reset to the last supplied settings; notification preview table gets named checkboxes, stable keys, accessible table name, semantic divider and explicit unsaved-preview notice. Host tab/router guard and actual notification persistence remain missing.

Candidate source/catalog blob evidence:
- `components/SuperadminSettingsConfigurationForm.tsx` — 6f6a4a109b5cc17576f014e3395ffd3249ed4f69
- `components/SuperadminSettingsConfigurationNotificationsPreview.tsx` — 9bf74e0b84d4b0d87565f681eb5a3b097f63c020
- `locales/superadmin_settings_configuration_en.json` — cb8fcfe14464c00cf5721784d73372241c8f64bc
- `locales/superadmin_settings_configuration_hi.json` — 6c3e06e9e1380ecc2e481ae8ae8642d359cac413
- `tests/SuperadminSettingsConfigurationLegacyForm.test.tsx` — ed5d7b8bd0b627a9900a7124cca985409fce63d8
- `tests/SuperadminSettingsConfigurationPreviewHarness.test.tsx` — 372aa833d39cfdf4db43ecfc7bf95068099c0256

See CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md and the cumulative ledgers. Tests NOT_RUN. Previous findings remain open except where an explicit targeted repair supersedes them. No final qualification or release freeze.
