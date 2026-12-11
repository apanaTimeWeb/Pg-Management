# Complaint Cases — Feature Map

## 1. Scope and Non-Scope

Owns complaint cases only; repair tasks remain independent.

## 2. Screen Inventory & Component Responsibility Map

- `manager_complaints_cases_types/ManagerComplaintsCasesViewTypes.ts`
- `manager_complaints_cases_mocks/manager_complaints_cases_fixtures/manager_complaints_cases.fixtures.ts`
- `manager_complaints_cases_components/ManagerComplaintsCasesList.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesDetails.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesMain.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesDetailMain.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesActive.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesLog.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesResolveModal.tsx`
- `manager_complaints_cases_hooks/useManagerComplaintsCases.ts`
- `manager_complaints_cases_types/ManagerComplaintsCasesTypes.ts`
- `error.tsx`
- `loading.tsx`
- `manager_complaints_cases_components/ManagerComplaintsCasesKPIs.tsx`
- `page.tsx`
- `[id]/page.tsx`
- `manager_complaints_cases_url_config.ts`

## 3. Navigation Contract & User Flows

/frontend_manager/manager_complaints/complaints_cases and [id] detail; legacy links retained by batch routing.

## 4. API Contract & UI Data Requirements

Existing synchronous listComplaints/updateComplaintStatus/resolveComplaintWithCost and detail API calls preserved. Original sample fallback moved to fixture. No invented HTTP contract.

## 5. Query Key Registry & Server State

Existing local React state.

## 6. Mutation Inventory & Lifecycle Operations

Review, assignment, start, resolution, close, reopen, priority, comments and alternate cost resolution retained. Some mutations only local.

## 7. Permissions and Role Rules

Existing property context/session; backend authorization not verified.

## 8. State Ownership & Architecture Flow

Main retains handlers and state; list/detail extracted; alternate workflow retained.

## 9. Offline, Loading, Empty, and Error States

Existing loading/error/empty behavior preserved; sample fallback is a gap.

## 10. Security and PII Rules

No new persistence or PII logs; hardcoded actor remains a gap.

## 11. Accessibility Requirements

Original markup; keyboard and focus audit pending.

## 12. Background Tasks & Realtime Events

No verified realtime.

## 13. Feature Flags & Tenant Settings

Existing property context only.

## 14. Cache Invalidation & Consistency

Existing local updates and alternate re-read unchanged.

## 15. Migration, Rollback & Edge Cases

Source ec7ee2f78580; revert batch; no data migration.

## 16. Test Coverage Map & Quality Gates

Static structural verification; runtime build/tests not run.

## 17. Architecture Exceptions

Legacy host API and suppressions retained; no waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: persistence, attachment handling, backend security, authoritative API, proper empty state.

## 19. Rule Compliance Checklist

Structural migration; full checklist NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Original mock fallback; no invented server or standalone harness.

## 21. Module Portability & Host Integration Guide

Host property context, session, ManagerApi and pagination required; portability not verified.

## 22. Deliverables & Version History

Version 1; portability NOT_VERIFIED.


## Consolidated E.02c.4/E.03 ownership

`manager_manager_complaints_cases_api/ManagerComplaintsCasesApi.ts` owns the original listComplaints, updateComplaintStatus and assignComplaint implementations; all aggregate properties and callers remain unchanged. `resolveComplaintWithCost` stays in the legacy aggregate because it writes complaint resolution before invoking OwnerFinance.createExpense for positive cost; moving it would introduce a direct cross-role feature dependency. Keep original property, actor, cost, category and description, no new authorization or financial behavior. URL config now resides at feature root, exact source blob. Full firewall/runtime compliance NOT_VERIFIED.

## Major Batch 2 — type and route reconciliation
Removed resolver and date-field assertions with identical emitted JavaScript. Detail navigation uses the existing feature route constant. No financial or mutation behavior changed.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 19; physical page entries: [id]/page.tsx, page.tsx.
- Local regression files: manager_complaints_cases_tests/ManagerComplaintsCasesApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 2; UI token candidates: 8.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Complaint detail rechecks session/property readiness, resets stale detail/timeline/draft on context change, handles missing record, and uses typed render fields; selection normalizes absence to null. Existing mutation actor and storage contracts unchanged.
