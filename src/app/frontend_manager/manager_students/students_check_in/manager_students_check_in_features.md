---
feature: "manager_students_check_in"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "94fbcac2ba0a437c1616005c2fc432c4f0c5079e"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Check-in / Check-out — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager views the original five-step arrival and departure checklist screens. Arrival covers verification, allocation, payment/deposit, inventory and final handover; departure covers dues, inspection, collection, settlement and final approval. Existing separate ten-step check-in form, data/form manager_students_check_in_hooks, progress and manager_students_check_in_constants remain in this submodule, but are not wired to the current route. Scope is the existing Manager frontend; backend entity and service ownership is not supplied.

## 2. Screen Inventory & Component Responsibility Map

- `manager_students_check_in_components/ManagerStudentsCheckInForm.tsx`
- `manager_students_check_in_components/ManagerStudentsCheckInFormSteps1to5.tsx`
- `manager_students_check_in_components/ManagerStudentsCheckInFormSteps6to10.tsx`
- `manager_students_check_in_components/ManagerStudentsCheckInMain.tsx`
- `manager_students_check_in_components/ManagerStudentsCheckInProgress.tsx`
- `manager_students_check_in_components/manager_students_check_in_views/ManagerStudentsCheckInArrivalFlow.tsx`
- `manager_students_check_in_components/manager_students_check_in_views/ManagerStudentsCheckInDepartureFlow.tsx`
- `manager_students_check_in_url_config.ts`
- `manager_students_check_in_constants/ManagerStudentsCheckInConstants.ts`
- `error.tsx`
- `manager_students_check_in_hooks/useManagerStudentsCheckInData.ts`
- `manager_students_check_in_hooks/useManagerStudentsCheckInForm.ts`
- `loading.tsx`
- `manager_students_check_in_mocks/manager_students_check_in_fixtures/manager_students_check_in.fixtures.ts`
- `page.tsx`
- `manager_students_check_in_types/ManagerStudentsCheckInTypes.ts`
- `manager_students_check_in_types/ManagerStudentsCheckInProcessTypes.ts`

Main owns independent arrival/departure selections, steps and checkboxes; extracted views consume those props. Ten-step form hook owns separate form state and Zod per-step validation.
- `manager_students_check_in_schemas/ManagerStudentsCheckInSchemas.ts` — original per-step Zod validation extracted unchanged from the type file.

## 3. Navigation Contract & User Flows

Open check-in/out tab, select original sample student, tick checklist, move next/previous and complete. `?mode=checkout` opens existing checkout view. Existing transfers/history/enquiryId query links preserved; no implemented transfers/history view or enquiry-prefill route wiring established.

## 4. API Contract & UI Data Requirements

Routed five-step main uses extracted original demo lists and local state. Retained separate wizard uses api.managerEnquiries.getById, api.managerCheckin.getVacantBeds/getCompatibilityScore/commitCheckin. No verified HTTP API.

## 5. Query Key Registry & Server State

Existing React local state; no verified TanStack Query registry. Do not invent query keys or backend contracts.

## 6. Mutation Inventory & Lifecycle Operations

Routed check-in/out completion only alerts; no authoritative bed or settlement changes. Existing separate wizard commit handler is preserved as source, not certified or activated.

## 7. Permissions and Role Rules

Existing Manager role shell and selected-property context where used; backend permission enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Main owns independent arrival/departure selections, steps and checkboxes; extracted views consume those props. Ten-step form hook owns separate form state and Zod per-step validation.

## 9. Offline, Loading, Empty, and Error States

Existing route error/loading files retained; current demo checklist has static nonempty fixtures. Real empty/error/permission/offline states not verified.

## 10. Security and PII Rules (Data Masking & Guards)

Existing demo records and inactive wizard contain sensitive credential/document/financial workflows; no new credentials or authorization assumptions. Do not enable production commit until verified tenant/actor and credential handling are supplied.

## 11. Accessibility Requirements (A11y)

Existing UI preserved; keyboard, focus, labels, WCAG contrast, reduced motion and 200% zoom NOT_VERIFIED.

## 12. Background Tasks & Realtime Events

No verified background job, socket or realtime contract supplied.

## 13. Feature Flags & Tenant Settings

Existing selected property context where used; no verified feature flags.

## 14. Cache Invalidation & Consistency

Existing sample lists moved unchanged into a module-local mock fixture; real wizard source retained separately. No new cache invalidation mechanism.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e. Files moved into canonical category directories, imports adjusted and existing UI extracted where needed. Legacy redirects preserve old addresses; revert batch commit to roll back.

## 16. Test Coverage Map & Quality Gates

Static import-path and line-count verification tracked separately. Build, typecheck, lint, unit tests, E2E and browser verification not executed.

## 17. Architecture Exceptions (ADRs)

No approved rule exception. Existing legacy dependencies retained for structural migration; do not waive them for release.

## 18. Known Contract Gaps & Bug Log

Five-step main mock completion, inactive ten-step wizard, original hardcoded default credential, random compatibility in legacy service, missing transfers/history implementation, raw dialogs, @ts-nocheck, no live API/harness.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders and route config created; full rule-by-rule and UI/UX checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_students/students_check_in; run npm run dev in original repository. Standalone MSW scenarios, host-stubs and test harness not established.

## 21. Module Portability & Host Integration Guide

After isolating dependencies: copy submodule, register route, align verified host contracts, run local manager_students_check_in_mocks and live tests. Standalone portability not established.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 or release claim.


## E.02b.1 — Check-in transaction ownership

`manager_manager_students_check_in_api/ManagerStudentsCheckInApi.ts` is the byte-identical existing check-in service, with its original enquiry-conversion import still pointing to the retained role service. The aggregate continues exposing `checkin` (not `managerCheckin`); the existing separate wizard's `api.managerCheckin` mismatch is unchanged. All parent/student, invoice, bed, document, agreement, wallet, conversion and audit mutations remain in their original order. No activation or security repair. The existing 234-line API exceeds the 200-line ceiling and requires separately verified decomposition; role-wide enquiry dependency remains a firewall gap. Full compliance NOT_VERIFIED.

## Major Batch 2 — size-bounded check-in API
ManagerStudentsCheckInApi.ts retains the three-property object. ManagerStudentsCheckInCommitApi.ts owns the exact original commitCheckin arrow initializer; CheckinData is type-only in ManagerStudentsCheckInDataTypes.ts. Mutation order, data, actor and calculation behavior preserved. Existing checkin/managerCheckin alias mismatch remains outside the ownership-only change.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 21; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_manager/manager_lib/manager_api/managerEnquiries.ts, src/components/ui/InputError.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/types/models.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 6; UI token candidates: 7.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 2

All six remaining suppressions removed. Local wizard uses the feature API directly; bed selection supplies both roomId and bedId, and vacancy/property/enquiry validity rechecked before commit. Typed form, progress icons, null-safe demo selections, existing per-step validation plus room/deposit/agreement/credential checks, single-submit guard and truthful failure state. No routed activation; page and five-step demo remain as before. Transaction implementation unchanged (inclusive rent schedule, user-vs-profile identities, default credentials, mock verified documents, random compatibility, referral conversion and non-atomic writes remain legacy release blockers). Two isolated regression suites cover actual storage contract and wizard behavior. No backend/auth or payment contract invented.
