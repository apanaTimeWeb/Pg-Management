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
