---
feature: "manager_admissions_applications"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "9dacdae81b2b0a2502e7c605a0f6c0185668850c"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Applications — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager uses the application pipeline to inspect candidates, filter by stage, verify documents locally and stage room/bed allocation. Existing source maps enquiries to admission candidates. The submodule does not implement authoritative allocation, admission approval or owner approval contracts. Backend service and database schema are not supplied; current source uses a browser-backed service.

## 2. Screen Inventory & Component Responsibility Map

- manager_admissions_applications_components/ManagerAdmissionsApplicationsMain.tsx — candidate list, filters, selection and local stage actions
- manager_admissions_applications_components/ManagerAdmissionsApplicationsDetails.tsx — extracted original candidate detail, operational pipeline and action controls
- manager_admissions_applications_components/manager_admissions_applications_modals/ManagerAdmissionsApplicationsNewEnquiryModal.tsx — original local enquiry form
- manager_admissions_applications_hooks/useManagerAdmissionsApplications.ts — reads enquiries and maps stages
- manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes.ts — original candidate and stage declarations
- manager_admissions_applications_utils/ManagerAdmissionsApplicationsUtils.ts — original stage color mapping

## 3. Navigation Contract & User Flows

Open Admissions → Applications, or select Verification/Approved/Rejected/Waiting List. The tab query selects an existing stage filter; All and Enquiry remain internal options. Select a candidate, inspect details, then use the existing local workflow controls. Legacy domain links redirect to this route with the corresponding stage.

## 4. API Contract & UI Data Requirements

`api.enquiries.listByProperty(propertyId)` is the existing synchronous source. Status mapping: contacted/interested → Application; visited → Verification; booked/converted → Approved; lost → Rejected; otherwise Enquiry. No verified HTTP contract.

## 5. Query Key Registry & Server State

No TanStack Query registry in source; hook uses React effect/callback. No endpoint or query keys fabricated.

## 6. Mutation Inventory & Lifecycle Operations

Stage transitions, document verification and room/bed prompts update localCandidates and selectedCandidate. The original invalid setCandidates reference was corrected to the existing setter; null guards prevent empty-list crashes. These changes are not persisted. New-enquiry form originally only closes and alerts; no write added. Owner approval, follow-up, scheduling controls lack verified implementation.

## 7. Permissions and Role Rules

Manager role shell and selected property context supplied by host. Server permission/tenant enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Hook owns read state; main owns filter, selected candidate and local edits. Sync candidates when source changes rather than on each selection; details and modal receive props.

## 9. Offline, Loading, Empty, and Error States

Existing spinner and filtered empty list retained. New null-detail fallback prevents crash on empty selection. Network/error handling not verified.

## 10. Security and PII Rules (Data Masking & Guards)

Candidate name, phone, email and room data are visible; PII masking and server isolation NOT_VERIFIED. No extra persistence added.

## 11. Accessibility Requirements (A11y)

Existing clickable candidate rows, forms and modal retained; keyboard, focus trap, labels, contrast and zoom not verified.

## 12. Background Tasks & Realtime Events

No verified background job/socket contract.

## 13. Feature Flags & Tenant Settings

Selected property comes from role context; no verified feature flags.

## 14. Cache Invalidation & Consistency

Local state only; no query invalidation or persistent reconciliation contract established.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 9dacdae81b2b0a2502e7c605a0f6c0185668850c. Extracted existing details/modal/manager_admissions_applications_types/formatter, moved source files and repaired obvious invalid setter/null paths. Revert batch commit to undo. Do not treat local status changes as backend approval.

## 16. Test Coverage Map & Quality Gates

Static paths/line counts checked separately; build, typecheck, unit, E2E and browser checks not run.

## 17. Architecture Exceptions (ADRs)

No approved architecture exception; transitional shared API and role context remain.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: persistent application mutation, verified room allocation, owner approval, new enquiry submission. Existing raw prompts, alert, hardcoded colors, absent standalone harness and incomplete action wiring.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical paths, domain shell and documentation trio created. Full 35+ checklist remains NOT_VERIFIED; existing contract and accessibility gaps remain.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_admissions/admissions_applications. Run npm run dev in repository. Standalone host stubs, MSW scenarios and harness not established; no standalone run claimed.

## 21. Module Portability & Host Integration Guide

Copy only after separating business dependencies and verifying host interfaces, fixtures and tests. Register canonical route; align host permission, property and API contracts; run mock/live checks.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; portability NOT_VERIFIED. No 8/8 claim.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 9; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts.
- Remaining suppression candidates: 0; UI token candidates: 4.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
