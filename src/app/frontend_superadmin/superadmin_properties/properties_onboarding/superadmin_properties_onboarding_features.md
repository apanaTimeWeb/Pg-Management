---
feature: properties_onboarding
owner_role: superadmin
status: PARTIAL
source_commit: "e7d6f5d26fa2c05ef65e143437aaffd8f78e65a4"
---
# Property onboarding

## 1. Scope and Non-Scope
Existing independent six-step property creation preview, with only first step fields implemented; no live onboarding.

## 2. Screen Inventory & Component Responsibility Map
Screen, Stepper, OrganizationForm, local draft hook and type. Steps remain local views, never sub-submodules.

## 3. Navigation Contract & User Flows
/frontend_superadmin/superadmin_properties/properties_onboarding; prior ?tab=add dispatches here. Cancel returns to portfolio.

## 4. API Contract & UI Data Requirements
CONTRACT_MISSING: create/draft/activation, account provisioning, documents and subscription assignment.

## 5. Query Key Registry & Server State
No server query, mock local form only.

## 6. Mutation Inventory & Lifecycle Operations
Save Draft and Activate remain visible but disabled, no server writes.

## 7. Permissions and Role Rules
Superadmin visibility only, backend permission unverified.

## 8. State Ownership & Architecture Flow
Local typed step and draft preserve first-step inputs across navigation inside wizard.

## 9. Offline, Loading, Empty, and Error States
No backend async states; implementation and tests pending.

## 10. Security and PII Rules
No persistence or credentials; draft is in memory.

## 11. Accessibility Requirements
Focus and labels require full WCAG review; original markup retained.

## 12. Background Tasks & Realtime Events
No verified welcome notification event.

## 13. Feature Flags & Tenant Settings
No verified settings or entitlements.

## 14. Cache Invalidation & Consistency
No server cache yet.

## 15. Migration, Rollback & Edge Cases
Source wizard extracted; no invented steps. Rollback via commit.

## 16. Test Coverage Map & Quality Gates
Draft transition test authored; runtime not executed.

## 17. Architecture Exceptions
No release exception approved.

## 18. Known Contract Gaps & Bug Log
Steps 2–5 missing and final submission unconnected.

## 19. Rule Compliance Checklist
G1 yes, G2 yes, G3 five executable files, G4/G5 not verified.

## 20. Standalone Run, Mock & Test Harness
npm run test -- src/app/frontend_superadmin/superadmin_properties/properties_onboarding; standalone harness and MSW pending.

## 21. Module Portability & Host Integration Guide
Copy directory, route registration, verify contracts and host tokens, execute tests.

## 22. Deliverables & Version History
PARTIAL source extraction; release blocked.


## Phase 2 remaining repair checkpoint

Local preview harness and bootstrap authored under `tests/harness/`; `contracts/host-stubs.d.ts` records no external application-host services consumed by the isolated preview. The host route wrapper, if present, is not the standalone entry. No invented MSW endpoints. Preview test authored; execution and standalone compilation remain NOT_VERIFIED. G4 live-service mock parity and G5 backend lifecycle alignment remain open.


### Batch 5 typed presentation boundary

The existing cancel callback is now declared in `contracts/host-stubs.d.ts` and consumed by the screen. Route host and standalone harness provide the same callback shape. No property creation or activation contract is invented.


### Batch 5 organization draft validation and accessible preview

Zod validates the only source-required field, PG Name; blank or whitespace names cannot advance. All source draft fields remain local and editable. Labels, error association, responsive stepper and draft review were repaired. Steps 2–5 explicitly disclose unavailable contracts and are not marked completed. No unverified fields, license restrictions, provisioning, uploads or save behavior were invented. Tests authored, not executed; the local draft hook is retained rather than claiming RHF migration or live transport parity.


## Residual Batch 9A

The existing six organization fields now use React Hook Form with the existing Zod schema/resolver, retained values across internal steps, labelled instance-specific inputs, native form submission and pending validation guard. Only the source-required name is validated; no new backend requirements are inferred. Missing steps remain unavailable. Regression assertions updated for asynchronous validation; tests not executed.


## Phase 4 Batch 3 — API, query and MSW contract readiness

- Exact URL config blob `8469169f3cd715055465d28e78f0aab9b44c12f9` at `2a5a8e4b3dc2e1bf0dde60f2de28c5a3af708862`: `SUPERADMIN_PROPERTIES_ONBOARDING_API` remains empty. No verified HTTP method/path, DTO envelope, permission or server mutation is asserted. Existing UI routes retained.
- Retained adapter evidence: No owning HTTP/business API adapter found before this batch; source presentation only.. Needed authoritative evidence (requirements, not a proposed server schema): Organization creation and all mandatory onboarding steps, draft/activation semantics.
- Added `api/superadmin_properties_onboarding.query_keys.ts`: reserved all/list/detail prefixes and resource identity, scoped by explicit tenant ID, user ID and nullable branch. No demo-derived scope, no request, no live useQuery/useMutation/invalidation; unbound until verified session and endpoint contracts. Scalar filters snapshot and reject nonfinite numbers. Source tests co-located; not executed.
- Existing harness `SuperadminPropertiesOnboardingHarness.tsx`: local presentation preview; no complete HTTP scenario selector. MSW ACTIVE_RECORDS, EMPTY_DATA, SERVER_500_ERROR, NETWORK_TIMEOUT, UNAUTHORIZED_401, FORBIDDEN_403, exact envelope and dataset scale tiers remain CONTRACT_MISSING / NOT_IMPLEMENTED. Do not register a handler against an empty endpoint map.
- Dedicated route error fallback (render failures only) now has non-disclosing message and reset callback; inline query error/permission/offline/loading behavior, actual idempotency and tenant-scoped cache invalidation await authoritative contracts. No runtime tests executed.


## Closure A1 — canonical source naming

- Moved types/SuperadminPropertiesOnboarding.types.ts to types/superadmin_properties_onboarding.types.ts; direct owning imports updated, exported names and data preserved.
No compatibility re-export facade introduced. Exact role graph checked; external inbound search is bounded, not runtime proof.
