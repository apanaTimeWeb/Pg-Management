---
feature: "manager_admissions_enquiries"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "9dacdae81b2b0a2502e7c605a0f6c0185668850c"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Enquiries — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager can view leads, search by name or phone, create leads, update statuses, review lost leads and initiate follow-ups or check-in. Existing implemented Kanban replaces the old sample-only route entry, not the underlying workflow. Legacy placeholder source remains as inactive reference. Current API is browser-backed; no live contract supplied.

## 2. Screen Inventory & Component Responsibility Map

- manager_admissions_enquiries_components/ManagerAdmissionsEnquiriesMain.tsx — existing pipeline orchestrator
- manager_admissions_enquiries_components/ManagerAdmissionsEnquiriesKanban.tsx — active lead columns and status/convert controls
- manager_admissions_enquiries_components/ManagerAdmissionsEnquiriesLost.tsx — lost lead list and pagination
- manager_admissions_enquiries_components/manager_admissions_enquiries_modals/ManagerAdmissionsEnquiriesModals.tsx — new lead and WhatsApp templates
- manager_admissions_enquiries_hooks/useManagerAdmissionsEnquiries.ts — existing CRUD, search, tabs and navigation
- manager_admissions_enquiries_types/ManagerAdmissionsEnquiriesTypes.ts — existing form/state declarations
- manager_admissions_enquiries_components/manager_admissions_enquiries_views/ManagerAdmissionsEnquiriesLegacyPlaceholder.tsx — former sample-only route, retained as inactive source reference

## 3. Navigation Contract & User Flows

Open Admissions → Enquiries. Active Pipeline shows New Lead, Contacted, Visited, Interested and Booked; Lost Leads & Follow-ups is an internal same-entity view. Add New Lead, update status, use contact actions, or navigate to check-in with enquiryId. Legacy /manager/enquiries and /frontend_manager/manager_enquiries redirect here.

## 4. API Contract & UI Data Requirements

`api.managerEnquiries.listByProperty(propertyId)`, `.create(formData)`, `.updateStatus(id,status,userId,lossReason)` are existing local calls. Browser-backed service seeds demo leads, writes audit rows and may increment referral rewards. No verified HTTP endpoints.

## 5. Query Key Registry & Server State

Existing local React state; no TanStack Query keys or server cache invented.

## 6. Mutation Inventory & Lifecycle Operations

Create lead, change status, lost reason prompt, WhatsApp availability/offer templates and check-in navigation preserved. No new live endpoint or mutation contract. Added noopener/noreferrer to existing external window action.

## 7. Permissions and Role Rules

Existing role session, assigned property context and user ID guard. Backend authorization NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Existing hook owns local enquiries, search, tab, modal form and pagination state. Existing Kanban/Lost/Modals render props. No sibling business import introduced.

## 9. Offline, Loading, Empty, and Error States

Existing loading/error route files retained; hook now clears state and ends loading when no property is selected. Empty columns and lost-list behavior retained. Live error scenarios not verified.

## 10. Security and PII Rules (Data Masking & Guards)

Names/phones/emails are existing contact data; tenant isolation and masking not verified. WhatsApp is user-triggered; no new data disclosure paths.

## 11. Accessibility Requirements (A11y)

Existing UI retained; modal keyboard/focus, contact label accessibility, responsive overflow and contrast not verified.

## 12. Background Tasks & Realtime Events

No verified live socket/queue contract. WhatsApp opens only on existing user action.

## 13. Feature Flags & Tenant Settings

Property selection and role session supplied by host; no verified flags.

## 14. Cache Invalidation & Consistency

Existing reload after create/status update; no query cache migration.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 9dacdae81b2b0a2502e7c605a0f6c0185668850c. Former placeholder retained under manager_admissions_enquiries_components/manager_admissions_enquiries_views, real existing pipeline connected to page. Legacy redirects preserve external routes; revert batch commit to undo.

## 16. Test Coverage Map & Quality Gates

Static paths/line counts checked separately; build, typecheck, unit, E2E and browser checks not run.

## 17. Architecture Exceptions (ADRs)

No approved architecture exception. Existing shared manager_lib dependencies retained until contract-aware migration.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: live enquiry service, permission envelope, idempotency. Existing raw prompt/alert, @ts-nocheck, browser demo data, unverified standalone harness and accessibility.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical paths, route config and docs created. Full 35+ verification remains NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_admissions/admissions_enquiries; npm run dev in repository. Standalone MSW/harness and host stubs not established; no standalone run claimed.

## 21. Module Portability & Host Integration Guide

Copy after isolating legacy API and host contracts. Register route, align permissions/property context and verified API, then run mocks and live checks.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; portability NOT_VERIFIED; no 8/8 claim.


## E.02b.1 — Retained enquiry conversion boundary

`manager_lib/manager_api/managerEnquiries.ts` remains in place pending explicit firewall reconciliation: Admissions Applications and Enquiries use its aggregate aliases, and Student Check-in reads by ID and directly invokes updateStatus during conversion. The latter caller now resides at `manager_students/students_check_in/students_check_in_api/managerCheckin.ts` with unchanged source. Preserve referral reward and audit mutations and both aggregate aliases. No new sibling import or duplicate implementation; role bucket remains a known architecture gap.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 11; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_manager/manager_lib/manager_api/managerEnquiries.ts, src/components/ui/Pagination.tsx.
- Remaining suppression candidates: 0; UI token candidates: 5.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
