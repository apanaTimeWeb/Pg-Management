---
feature: data_governance_duplicates
owner_role: superadmin
status: PARTIAL
source_commit: "e7d6f5d26fa2c05ef65e143437aaffd8f78e65a4"
---
# Duplicate management

## 1. Scope and Non-Scope
Duplicate detection and review preview from prior Main component. No real scan or merge.

## 2. Screen Inventory & Component Responsibility Map
Screen, Detect and Review components; stage hook and type. Detect and review remain internal steps, not nested submodules.

## 3. Navigation Contract & User Flows
/frontend_superadmin/superadmin_data_governance/data_governance_duplicates; legacy ?tab=duplicates dispatches here.

## 4. API Contract & UI Data Requirements
CONTRACT_MISSING: authorized detection, review, merge and reject contracts. No invented API.

## 5. Query Key Registry & Server State
No live query or server cache; static demonstration only.

## 6. Mutation Inventory & Lifecycle Operations
Original controls are visible, destructive merge/reject are disabled because no verified contract exists.

## 7. Permissions and Role Rules
Superadmin role shell only; backend authority unverified.

## 8. State Ownership & Architecture Flow
Local stage hook owns detect/review; no sibling business state.

## 9. Offline, Loading, Empty, and Error States
No live async request; full async/offline behavior pending.

## 10. Security and PII Rules
Do not submit sample personal data to a server; no merge side effect.

## 11. Accessibility Requirements
Keyboard, contrast, responsive and focus tests pending.

## 12. Background Tasks & Realtime Events
No verified background scanner/job contract.

## 13. Feature Flags & Tenant Settings
No verified feature flag contract.

## 14. Cache Invalidation & Consistency
No verified invalidation or tenant-scoped query keys.

## 15. Migration, Rollback & Edge Cases
Source JSX extracted, explicit preview wording added; Git rollback.

## 16. Test Coverage Map & Quality Gates
Stage hook test authored, not executed.

## 17. Architecture Exceptions
Provisional source boundary; not a release exception.

## 18. Known Contract Gaps & Bug Log
Missing backend contracts, MSW and standalone harness.

## 19. Rule Compliance Checklist
G1 independent route yes; G2 local stage yes; G3 five executable source files; G4/G5 NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness
npm run test -- src/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates; host dependency installation and browser execution pending.

## 21. Module Portability & Host Integration Guide
Transfer folder, register route, verify actual server contracts and host tokens, run local/standalone tests; not yet portable.

## 22. Deliverables & Version History
Phase 2 provisional extraction; no final pass.


## Phase 2 remaining repair checkpoint

Local preview harness and bootstrap authored under `tests/harness/`; `contracts/host-stubs.d.ts` records no external application-host services consumed by the isolated preview. The host route wrapper, if present, is not the standalone entry. No invented MSW endpoints. Preview test authored; execution and standalone compilation remain NOT_VERIFIED. G4 live-service mock parity and G5 backend lifecycle alignment remain open.


### Batch 5 typed presentation boundary

The screen accepts an optional initial stage from its existing local stage type, declared in `contracts/host-stubs.d.ts`. Default detection and all stage transitions remain unchanged. No database scan, merge or rejection service is introduced.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `0491d5d853d39743831b2bbfa8b340c9233decb4` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Duplicate evidence and candidate identity, merge authority, conflict rules and rollback semantics.
- Added `api/superadmin_data_governance_duplicates.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminDataGovernanceDuplicatesHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminDataGovernanceDuplicates.types.ts to types/superadmin_data_governance_duplicates.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_data_governance_duplicates.url_config.ts (blob 0491d5d853d39743831b2bbfa8b340c9233decb4). Literal route destinations: `/frontend_superadmin/superadmin_data_governance/data_governance_duplicates`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_data_governance_duplicates.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 6; component files: 3; local mock sources: 0; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminDataGovernanceDuplicatesHarness.tsx (blob f10ab15ccc4d196ff0cdfae704d8f5c35553c1c3); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminDataGovernanceDuplicatesHarness.test.tsx, tests/SuperadminDataGovernanceDuplicatesStage.test.tsx, tests/superadmin_data_governance_duplicates.query_keys.test.ts, tests/superadmin_data_governance_duplicates.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminDataGovernanceDuplicatesDetect.tsx`
- `components/SuperadminDataGovernanceDuplicatesReview.tsx`
- `components/SuperadminDataGovernanceDuplicatesScreen.tsx`

### Local source boundaries
- `api/superadmin_data_governance_duplicates.query_keys.ts`
- `hooks/useSuperadminDataGovernanceDuplicatesStage.ts`
- `types/superadmin_data_governance_duplicates.types.ts`
