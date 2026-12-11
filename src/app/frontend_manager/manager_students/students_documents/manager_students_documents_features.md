---
feature: "manager_students_documents"
owner_role: "manager"
module_version: 1
api_contract_source: "existing-source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "94fbcac2ba0a437c1616005c2fc432c4f0c5079e"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Student Documents — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager selects a student, reviews existing document status list, opens preview, verifies, requests correction or adds notes. Original deletion restriction and upload control are retained; preview is a placeholder rather than an encrypted-file viewer. Scope is the existing Manager frontend; backend entity and service ownership is not supplied.

## 2. Screen Inventory & Component Responsibility Map

- `manager_students_documents_components/ManagerStudentsDocumentsMain.tsx`
- `manager_students_documents_components/ManagerStudentsDocumentsStatusBadge.tsx`
- `manager_students_documents_components/manager_students_documents_modals/ManagerStudentsDocumentsViewModal.tsx`
- `manager_students_documents_url_config.ts`
- `error.tsx`
- `manager_students_documents_hooks/useManagerStudentsDocuments.ts`
- `loading.tsx`
- `page.tsx`
- `manager_students_documents_types/ManagerStudentsDocumentsTypes.ts`

Hook owns students, documents, loading; main owns search, selected student, selected document and preview visibility. Status badge and preview modal extracted.

## 3. Navigation Contract & User Flows

Open Documents → choose student → inspect status → open document preview or use existing review actions. Missing document view is guarded by original handler.

## 4. API Contract & UI Data Requirements

Existing useManagerDocuments uses simulated delay and mock student/document arrays. No verified upload/download/document review HTTP service.

## 5. Query Key Registry & Server State

Existing React local state; no verified TanStack Query registry. Do not invent query keys or backend contracts.

## 6. Mutation Inventory & Lifecycle Operations

Existing verify/correction/note calls update local document array by document name; no verified persistence, upload, secure preview or deletion contract.

## 7. Permissions and Role Rules

Existing Manager role shell and selected-property context where used; backend permission enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Hook owns students, documents, loading; main owns search, selected student, selected document and preview visibility. Status badge and preview modal extracted.

## 9. Offline, Loading, Empty, and Error States

Existing route error/loading retained and unselected student fallback retained. Original main loading handling and live async coverage not verified.

## 10. Security and PII Rules (Data Masking & Guards)

Identity documents are sensitive; current mock preview must not be represented as actual encrypted storage. No upload or document access control proof.

## 11. Accessibility Requirements (A11y)

Existing UI preserved; keyboard, focus, labels, WCAG contrast, reduced motion and 200% zoom NOT_VERIFIED.

## 12. Background Tasks & Realtime Events

No verified background job, socket or realtime contract supplied.

## 13. Feature Flags & Tenant Settings

Existing selected property context where used; no verified feature flags.

## 14. Cache Invalidation & Consistency

Existing mock arrays in hook retained, no new document contents. No new cache invalidation mechanism.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 94fbcac2ba0a437c1616005c2fc432c4f0c5079e. Files moved into canonical category directories, imports adjusted and existing UI extracted where needed. Legacy redirects preserve old addresses; revert batch commit to roll back.

## 16. Test Coverage Map & Quality Gates

Static import-path and line-count verification tracked separately. Build, typecheck, lint, unit tests, E2E and browser verification not executed.

## 17. Architecture Exceptions (ADRs)

No approved rule exception. Existing legacy dependencies retained for structural migration; do not waive them for release.

## 18. Known Contract Gaps & Bug Log

Shared demo document list across students, placeholder preview, incomplete upload action, raw prompts, @ts-nocheck, no real document contract or standalone harness.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical folders and route config created; full rule-by-rule and UI/UX checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_students/students_documents; run npm run dev in original repository. Standalone MSW scenarios, host-stubs and test harness not established.

## 21. Module Portability & Host Integration Guide

After isolating dependencies: copy submodule, register route, align verified host contracts, run local mocks and live tests. Standalone portability not established.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 or release claim.


## E.02c.2 — Stored document reader ownership

`manager_manager_students_documents_api/ManagerStudentsDocumentsApi.ts` owns the original `listDocuments` reader, still exposed through the existing aggregate object. No actual method caller was detected among aggregate consumers. Preserve its exact property/deletion filtering, descending timestamp ordering and read-only behavior. The routed mock document review hook, preview and upload limitations remain unchanged; Student Check-in's existing storage writes remain separate. No new access, persistence, permission, upload, route or preview behavior. Aggregate coupling remains unresolved; full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 11; physical page entries: page.tsx.
- Local regression files: manager_students_documents_tests/ManagerStudentsDocumentsApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 0; UI token candidates: 4.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
