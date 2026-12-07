---
feature: "billing_refunds"
owner_role: superadmin
status: PARTIAL
source_commit: "e7d6f5d26fa2c05ef65e143437aaffd8f78e65a4"
---
# SuperadminBillingRefunds

## 1. Scope and Non-Scope
Refund request list, local selection, processing timeline, review notes and approval/rejection controls. Existing preview, not production persistence.

## 2. Screen Inventory & Component Responsibility Map
Screen → List/Detail; hook owns selection; type defines record; source fixture contains 2 records.

## 3. Navigation Contract & User Flows
/frontend_superadmin/superadmin_billing/billing_refunds; former ?tab=refunds redirects here; Back resets selected record.

## 4. API Contract & UI Data Requirements
CONTRACT_MISSING: authoritative refund service, DTO, authorization and lifecycle. No endpoint invented.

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
npm run test -- src/app/frontend_superadmin/superadmin_billing/billing_refunds; MSW and standalone harness pending.

## 21. Module Portability & Host Integration Guide
Copy folder, register route, verify host tokens and actual backend contract, run tests. Not yet portable.

## 22. Deliverables & Version History
Phase 2 source extraction checkpoint. NOT release-ready.


## Phase 2 remaining repair checkpoint

Local preview harness and bootstrap authored under `tests/harness/`; `contracts/host-stubs.d.ts` records no external application-host services consumed by the isolated preview. The host route wrapper, if present, is not the standalone entry. No invented MSW endpoints. Preview test authored; execution and standalone compilation remain NOT_VERIFIED. G4 live-service mock parity and G5 backend lifecycle alignment remain open.


### Batch 5 typed presentation boundary

The screen consumes `SuperadminBillingRefundsPreviewInput` from `contracts/host-stubs.d.ts`, based on the existing local record type. Omitted records retain the fixture; explicit empty arrays remain empty. No new financial API, authorization or persistence contract is asserted.


## Phase 3 Batch 3 — local contract and lifecycle checkpoint

Preview selection resolves against current supplied records by ID; replacement refreshes detail and removal clears it. Approval/rejection, notifications, gateway execution and financial authorization remain CONTRACT_MISSING. Regression source authored; not executed.


## Phase 3 Batch 4 — static UI repair

Refund list uses stable record identity, scoped column headers, row-specific preview action names and preserved full reason in title. Detail uses existing semantic tokens and labels notes as unsaved local preview; approve/reject remain disabled. Regression source covers local note label and disabled actions; no gateway or server policy inferred.
