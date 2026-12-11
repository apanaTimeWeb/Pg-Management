---
feature: "manager_finance_fees"
owner_role: "manager"
module_version: 1
manager_finance_fees_api_contract_source: "existing browser-backed source; live contract unverified"
last_verified_date: "2026-12-11"
last_verified_commit: "259c2232583b5aeb5d49b4dceaff7e8c1a2217ba"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Fees & Dues — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager views property invoice records, searches by student/room, filters status, examines fee breakdown and uses the existing full cash settlement. Plan pricing, global fee rules, discounts, refunds and payment gateway integration are outside this batch. Host dependencies are ManagerPropertyContext, useManagerSession, URL pagination and legacy ManagerApi; it transitively calls Owner finance and browser storage.

## 2. Screen Inventory & Component Responsibility Map

Main composes extracted original Metrics, List, Details and PaymentModal. Alternative Stats/Table retained as inactive views. Hook owns read/filter/settlement, adapter owns existing service calls, utility holds arithmetic and checks, schema validates mapped invoice.

- `manager_finance_fees_api/ManagerFinanceFeesApi.ts`
- `manager_finance_fees_components/ManagerFinanceFeesDetails.tsx`
- `manager_finance_fees_components/ManagerFinanceFeesList.tsx`
- `manager_finance_fees_components/ManagerFinanceFeesMain.tsx`
- `manager_finance_fees_components/ManagerFinanceFeesMetrics.tsx`
- `manager_finance_fees_components/manager_finance_fees_modals/ManagerFinanceFeesPaymentModal.tsx`
- `manager_finance_fees_components/manager_finance_fees_views/ManagerFinanceFeesStats.tsx`
- `manager_finance_fees_components/manager_finance_fees_views/ManagerFinanceFeesTable.tsx`
- `manager_finance_fees_url_config.ts`
- `manager_finance_fees_constants/ManagerFinanceFeesConstants.ts`
- `error.tsx`
- `manager_finance_fees_hooks/useManagerFinanceFees.ts`
- `loading.tsx`
- `manager_finance_fees_mocks/manager_finance_fees_fixtures/manager_finance_fees.fixtures.ts`
- `page.tsx`
- `manager_finance_fees_schemas/ManagerFinanceFeesSchemas.ts`
- `manager_finance_fees_tests/manager_finance_fees.manager_finance_fees_utils.test.ts`
- `manager_finance_fees_types/ManagerFinanceFeesTypes.ts`
- `manager_finance_fees_utils/ManagerFinanceFeesUtils.ts`

## 3. Navigation Contract & User Flows

Domain root redirects to /frontend_manager/manager_finance/finance_fees with query preservation. Fees/Dues, Today, Pending, Overdue and History links remain in the Finance sidebar. Pending/overdue select matching status; History selects paid invoices only, not actual transaction history. Today shows the combined invoice view because no daily payment history contract exists. Upcoming filter is retained but the source invoice statuses are only paid/pending/overdue. Payment modal is internal.

## 4. API Contract & UI Data Requirements

Existing synchronous calls: finance.seedMonthlyInvoices(propertyId), finance.listInvoices(propertyId), managerOperations.listStudents(propertyId); cash settlement invokes finance.recordCashPayment({propertyId,studentId,amount,method:'cash'}, actorId, invoiceId). Re-read exact invoice before write and check paid status afterward. Existing view fields: id, propertyId, studentId, amount, status, dueDate, month, createdAt, studentName, roomBed. Mapped data validated locally with installed Zod. No HTTP endpoint/envelope supplied. Invoice amount is original rupee value, not a new minor-unit convention. Existing auto-seeding mutates local invoices and dues; not an authoritative backend billing service.

## 5. Query Key Registry & Server State

No TanStack Query registry. Legacy synchronous local read state remains; no invented query keys or network endpoints. Scope includes user/property identity.

## 6. Mutation Inventory & Lifecycle Operations

Full cash write retained from existing reachable fee flow. Original service records payment, marks invoice paid, and deducts dues. Added exact full positive finite amount, typed PAY confirmation, current invoice/property/status check, client session/property guard, synchronous in-flight guard, and post-write status verification. No partial/UPI/bank/receipt delivery implemented. Disabled unsupported fields instead of silently discarding their values. Reminder feedback explicitly says delivery is disconnected. Add-charge/receipt placeholders remain visible disabled. Legacy alternative table is retained but not routed; its action signature passes full invoice amount. No real HTTP idempotency or atomic transaction proof.

## 7. Permissions and Role Rules

Manager role and assigned property check precede load/seed/write in the active path. Host session is browser-backed; backend tenant/role enforcement NOT_VERIFIED. Existing owner-only restrictions remain visible. The fee mutation existed on the original routed screen; no new payment mode exposed.

## 8. State Ownership & Architecture Flow

Read hook owns scoped invoices/load/error/filter. Main owns search, selected ID, modal; current invoice derived from refreshed records rather than stale object. Utilities preserve original fee total = rent + mess + electricity + other + fine - discount; balance = total - paid. Existing source maps full invoice amount to rent and zero to unspecified breakdown fields; this is not itemized billing evidence. Original unused dashboard rentStats lookup returned an absent field, and called a separate demo-seeding path; not used by active UI, stats remains null. Alternative Stats and Table retained.

## 9. Offline, Loading, Empty, and Error States

Existing route loading/error retained. Main loading, no property, unauthorized, safe retry and list empty states added. No verified offline or partial server states. Hardcoded KPI figures removed: pending = sum of unpaid invoice amounts; overdue = sum of overdue invoices; today's collection and upcoming dues unavailable. Paid invoice history shows amount/status only, not fabricated payment method/date.

## 10. Security and PII Rules (Data Masking & Guards)

Student names, invoice amounts and property IDs are sensitive. No new logs or storage. Existing Owner-backed local writes and seeding are non-atomic, and client guards cannot establish server security. No real ledger or receipt success asserted. If outcome cannot be confirmed, reload and verify before retrying.

## 11. Accessibility Requirements (A11y)

Keyboard selection and search label added; typed confirmation and close label on payment form. Other labels/modal focus management, contrast, 200% zoom, reduced motion and seven-width runtime audit remain unverified.

## 12. Background Tasks & Realtime Events

No verified realtime/background task or receipt/reminder delivery contract.

## 13. Feature Flags & Tenant Settings

Existing selected property/session only; no feature flags invented.

## 14. Cache Invalidation & Consistency

Reload after settlement from the existing source, including a verification read; no optimistic financial mutation. No TanStack Query invalidation or server reconciliation proof.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 259c2232583b5aeb5d49b4dceaff7e8c1a2217ba. Existing main JSX extracted into metrics/list/details/modal and local utility; original fixture moved out of active code. Old URLs preserved by redirects and domain root query-preserving redirect. Restore original branch by reverting batch commit; no data migration. Note original full cash operation was already reachable. No payment/expense data modified by the migration itself.

## 16. Test Coverage Map & Quality Gates

Four Vitest regression cases written: formula/balance, paid mapping, filter and full-cash eligibility rejection. Original fixture retained for reference; manager_finance_fees_tests use synthetic invoice. Static path/line-count and blob checks separately recorded; Vitest, typecheck, build, RTL, browser/E2E not executed.

## 17. Architecture Exceptions (ADRs)

No approved exception; legacy host local service is transitional and not a release waiver. Zod installed version differs from locked rulebook version; no dependency changes made.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: authoritative invoice breakdown, partial payments, receipt/reminder delivery, transaction history, daily collection, upcoming classification, idempotency and atomic settlement. Host browser storage/cross-role API, mandatory locales, full MSW scenarios, host stubs, harness, semantic tokens and retained suppressions remain unresolved.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural checks: route hierarchy, canonical category directories, configured URLs, source count, ceiling, documentation and static imports. Full 35+ canonical checklist and UI/UX DoD NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_finance/finance_fees. Targeted command: npm run test -- src/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_manager_finance_fees_manager_finance_fees_tests/manager_finance_fees.manager_finance_fees_utils.test.ts. Pure local regression manager_finance_fees_tests and fixture present. Standalone runtime, contracts/host-stubs.d.ts, MSW scenarios and harness not established; no endpoints invented to fake them.

## 21. Module Portability & Host Integration Guide

Standalone copy requires approved host read/write contract, auth/tenant guard, local adapter, manager_finance_fees_mocks and manager_finance_fees_tests. Host build/lint/TS and runtime integration not verified.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. 8/8 portability NOT_VERIFIED. No full release or security certification.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 19; physical page entries: page.tsx.
- Local regression files: manager_finance_fees_tests/manager_finance_fees.utils.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts.
- Remaining suppression candidates: 0; UI token candidates: 9.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
