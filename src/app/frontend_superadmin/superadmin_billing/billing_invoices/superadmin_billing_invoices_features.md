---
feature: "billing_invoices"
owner_role: superadmin
status: PARTIAL
source_commit: "e7d6f5d26fa2c05ef65e143437aaffd8f78e65a4"
---
# SuperadminBillingInvoices

## 1. Scope and Non-Scope
Invoice list, local selection, detail document, delivery/download/cancel/refund controls. Existing preview, not production persistence.

## 2. Screen Inventory & Component Responsibility Map
Screen → List/Detail; hook owns selection; type defines record; source fixture contains 3 records.

## 3. Navigation Contract & User Flows
/frontend_superadmin/superadmin_billing/billing_invoices; former ?tab=invoices redirects here; Back resets selected record.

## 4. API Contract & UI Data Requirements
CONTRACT_MISSING: authoritative invoice service, DTO, authorization and lifecycle. No endpoint invented.

## 5. Query Key Registry & Server State
No server query yet; fixture only. Query/tenant cache NOT_VERIFIED.

## 6. Mutation Inventory & Lifecycle Operations
Existing unconnected mutation/delivery controls remain visible but disabled. No mutation side effects.

## 7. Permissions and Role Rules
Superadmin shell visibility; server permissions unverified.

## 8. State Ownership & Architecture Flow
Module-local typed selection; no sibling business imports.

## 9. Offline, Loading, Empty, and Error States
Local selection only; server async/offline states require contract.

## 10. Security and PII Rules
Sample records only; no financial mutation, real customer data or gateway secret access.

## 11. Accessibility Requirements
Button and keyboard interaction verification pending; existing legacy layout retained.

## 12. Background Tasks & Realtime Events
No confirmed event contract.

## 13. Feature Flags & Tenant Settings
No confirmed entitlement or flags contract.

## 14. Cache Invalidation & Consistency
No server cache. Invalidation not verified.

## 15. Migration, Rollback & Edge Cases
Exact existing list/detail JSX and fixtures extracted; rollback via Git.

## 16. Test Coverage Map & Quality Gates
Fixture integrity test authored; behavior, tsc, build NOT_EXECUTED.

## 17. Architecture Exceptions
Provisional boundary; no approved release exception.

## 18. Known Contract Gaps & Bug Log
G4/G5 not closed, backend financial contract missing.

## 19. Rule Compliance Checklist
G1 navigation yes; G2 local state yes; G3 five executable source files; G4/G5 NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness
npm run test -- src/app/frontend_superadmin/superadmin_billing/billing_invoices; MSW and standalone harness pending.

## 21. Module Portability & Host Integration Guide
Copy folder, register route, verify host tokens and actual backend contract, run tests. Not yet portable.

## 22. Deliverables & Version History
Phase 2 source extraction checkpoint. NOT release-ready.


## Phase 2 remaining repair checkpoint

Local preview harness and bootstrap authored under `tests/harness/`; `contracts/host-stubs.d.ts` records no external application-host services consumed by the isolated preview. The host route wrapper, if present, is not the standalone entry. No invented MSW endpoints. Preview test authored; execution and standalone compilation remain NOT_VERIFIED. G4 live-service mock parity and G5 backend lifecycle alignment remain open.


### Batch 5 typed presentation boundary

The screen consumes `SuperadminBillingInvoicesPreviewInput` from `contracts/host-stubs.d.ts`, based on the existing local record type. Omitted records retain the fixture; explicit empty arrays remain empty. No new financial API, authorization or persistence contract is asserted.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

Preview invoice-number search now filters only supplied local records, with separate empty and no-match states. The selected detail is resolved against the current supplied records by ID; replacement refreshes detail, removal clears it. Existing read-only financial actions remain disabled. Regression sources authored; not executed.


## Phase 3 Batch 4 — static UI repair

Invoice list action names now identify the selected record, column headers have explicit scopes, and disabled operations have distinct names. Detail document uses existing semantic host colors, responsive wrapping and sample-only disabled download/email. Regression source covers accessibility labels and disabled actions; runtime and full localization remain unverified.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `3742a648edef2ec2ef634a381a6d548ef0146fc0` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_BILLING_INVOICES_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Invoice identity, monetary units, tax, status transitions, download and delivery authorization.
- Added `api/superadmin_billing_invoices.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminBillingInvoicesHarness.tsx`: local ACTIVE_RECORDS / EMPTY_DATA switch now uses capability-owned mocks/scenarios registry; NOT MSW. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminBillingInvoices.types.ts to types/superadmin_billing_invoices.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.

## Closure A3 — current static inventory and contract handoff

This dated checkpoint supersedes earlier physical counts, paths and readiness descriptions in this map; historical sections remain as migration evidence. It does not certify semantic compliance.

- Approved review baseline: 7035324dd12f974e32452e3ad3aae80348fa9987. A3 registry tests are authored, not executed; source and report hashes are in role-level CLOSURE_A3_SOURCE_COVERAGE.tsv.
- Entry: page.tsx; error fallback: error.tsx; config: config/superadmin_billing_invoices.url_config.ts (blob 3742a648edef2ec2ef634a381a6d548ef0146fc0). Literal route destinations: `/frontend_superadmin/superadmin_billing/billing_invoices`.
- Source tab selectors: no literal tab array in this config. Route selectors and route expressions remain unchanged in A3.
- API export is physically empty; CONTRACT_MISSING. No owning .api.ts adapter found; no backend behavior inferred.
- Reserved cache registry: api/superadmin_billing_invoices.query_keys.ts; explicit tenant/user and nullable branch, finite scalar filters, accessor and prototype-key rejection. No live endpoint or invalidation semantics asserted.
- Owning business source files: 6; component files: 3; local mock sources: 2; schemas: 0. This is a physical inventory, not qualification of all five gates.
- Standalone preview: tests/harness/SuperadminBillingInvoicesHarness.tsx (blob f47c0fc75f1c7fcea4f3fe92d0a991c7e1d7df88); direct literal alias imports outside owning capability: 0. Host package resolution, transitive runtime and MSW parity remain unverified.
- Local test source paths (4, all NOT_RUN): tests/SuperadminBillingInvoicesFixture.test.ts, tests/SuperadminBillingInvoicesHarness.test.tsx, tests/superadmin_billing_invoices.query_keys.test.ts, tests/superadmin_billing_invoices.route_error.test.tsx.
- Canonical numbered feature-map sections physically present: 22/22. Section presence is not proof that contract-dependent content is complete.
- A2 locale pairs remain catalog-only; next-intl, actual locale provider, canonical host theme and runtime checks blocked. Required mirrored Playwright suite belongs outside the approved role write scope; no in-role replacement is represented as E2E.

### Current component inventory
- `components/SuperadminBillingInvoicesDetail.tsx`
- `components/SuperadminBillingInvoicesList.tsx`
- `components/SuperadminBillingInvoicesScreen.tsx`

### Local source boundaries
- `api/superadmin_billing_invoices.query_keys.ts`
- `hooks/useSuperadminBillingInvoicesSelection.ts`
- `types/superadmin_billing_invoices.types.ts`
