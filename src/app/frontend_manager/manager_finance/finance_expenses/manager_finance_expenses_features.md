---
feature: "manager_finance_expenses"
owner_role: "manager"
module_version: 1
manager_finance_expenses_api_contract_source: "existing browser-backed source; live contract unverified"
last_verified_date: "2026-12-11"
last_verified_commit: "259c2232583b5aeb5d49b4dceaff7e8c1a2217ba"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Expenses — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager reviews the existing expense list and expense form, category labels, grocery cost and per-student calculation. Original route rendered three sample entries; the pre-existing separate expense implementation was disconnected. It is now routed for review, with saving blocked pending verified manager write permission. No new live ledger, petty cash approval, salary payment or financial write activated.

## 2. Screen Inventory & Component Responsibility Map

Existing Main composes Header, List, Modal. Old sample page preserved as inactive view. Existing hook owns read/form/pagination; adapter preserves original service functions; utility holds grocery metrics/sort; extracted schema validates form.

- `manager_finance_expenses_api/ManagerFinanceExpensesApi.ts`
- `manager_finance_expenses_components/ManagerFinanceExpensesHeader.tsx`
- `manager_finance_expenses_components/ManagerFinanceExpensesList.tsx`
- `manager_finance_expenses_components/ManagerFinanceExpensesMain.tsx`
- `manager_finance_expenses_components/manager_finance_expenses_modals/ManagerFinanceExpensesModal.tsx`
- `manager_finance_expenses_components/manager_finance_expenses_views/ManagerFinanceExpensesLegacyPlaceholder.tsx`
- `manager_finance_expenses_url_config.ts`
- `manager_finance_expenses_constants/ManagerFinanceExpensesConstants.ts`
- `error.tsx`
- `manager_finance_expenses_hooks/useManagerFinanceExpenses.ts`
- `loading.tsx`
- `manager_finance_expenses_mocks/manager_finance_expenses_fixtures/manager_finance_expenses.fixtures.ts`
- `page.tsx`
- `manager_finance_expenses_schemas/ManagerFinanceExpensesSchemas.ts`
- `manager_finance_expenses_tests/manager_finance_expenses.manager_finance_expenses_utils.test.ts`
- `manager_finance_expenses_types/ManagerFinanceExpensesTypes.ts`
- `manager_finance_expenses_utils/ManagerFinanceExpensesUtils.ts`

## 3. Navigation Contract & User Flows

Open Finance → Expenses at /frontend_manager/manager_finance/finance_expenses. /manager/expenses and /frontend_manager/manager_expenses redirect here. Original sample page retained inactive in manager_finance_expenses_components/manager_finance_expenses_views. Review Expense Form opens the original RHF/Zod form, but submit is disabled and handler explicitly blocks writes. Existing pagination controls and category options retained.

## 4. API Contract & UI Data Requirements

Original read calls finance.getStats(actorId,propertyId) and managerOperations.listStudents(propertyId). OwnerStats filters properties by ownerId before reading expenses; a manager ID cannot establish complete manager ledger. Adapter preserves original reader and additionally filters returned expenses to selected property. Original createExpense({propertyId,category,amount:Number(data.amount),description}, actorId) code is preserved in local adapter but not called from new route. No replacement owner ID, bypass, endpoint or financial record invented. Expense fields: id, propertyId, category, amount, date, description, recordedBy.

## 5. Query Key Registry & Server State

No TanStack Query registry; synchronous legacy local reads retained. No HTTP query key/invalidation fabricated.

## 6. Mutation Inventory & Lifecycle Operations

Original RHF category/amount/description form and Zod schema extracted. Finite positive amount validation hardened; staff_salary exclusion retained. Existing mutation preserved as inactive source; no save success or persistent expense action exposed from the newly connected route. Original route never called this mutation. Review form clearly labels save unavailable.

## 7. Permissions and Role Rules

Manager role and assigned property required before read path. Existing read is owner-scoped, so manager-specific read/write permission is not established. Do not spoof an owner identity or enable write. Backend enforcement NOT_VERIFIED.

## 8. State Ownership & Architecture Flow

Hook owns scoped expense records, student count, loading/error, modal, RHF and existing URL pagination. Main uses extracted calculation: current month/year only; kitchen_stock or groceries sum; per student = sum / studentCount when positive, else 0. Original descending date sort and pagination retained. Header totals show dash when no records returned because empty owner-scoped response is not authoritative zero.

## 9. Offline, Loading, Empty, and Error States

Existing route loading/error kept. Property required, unauthorized, safe retry and empty returned-record message present. Incomplete ledger warning visible. No verified offline/partial backend state.

## 10. Security and PII Rules (Data Masking & Guards)

Expense records and actor/property identifiers are sensitive. No new PII logging, owner impersonation or browser persistence. Read adapter does not establish backend authorization; new financial writes are blocked.

## 11. Accessibility Requirements (A11y)

Existing form labels associated with controls, close button labeled, save restriction explicit. Runtime keyboard/focus, contrast, modal trap, zoom, reduced motion and seven viewport manager_finance_expenses_tests remain unverified.

## 12. Background Tasks & Realtime Events

No verified realtime or background expense contract.

## 13. Feature Flags & Tenant Settings

No feature flags invented. Uses existing property/session context.

## 14. Cache Invalidation & Consistency

Existing synchronous read on scope changes; no optimistic write, no query cache introduced.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 259c2232583b5aeb5d49b4dceaff7e8c1a2217ba. Original sample page and inactive mutation retained, actual existing implementation wired in read/review mode. Legacy aliases configured. Revert commit to restore source structure. No expense records changed by migration.

## 16. Test Coverage Map & Quality Gates

Four Vitest regression cases written: current-month two-category grocery sum, zero-student division guard, immutable sorting, invalid amounts. Synthetic fixtures are test-only. Build/TS/RTL/E2E/Vitest execution not verified.

## 17. Architecture Exceptions (ADRs)

No approved exception. Browser-backed Owner service is legacy debt; no dependency changes or invented write permission.

## 18. Known Contract Gaps & Bug Log

BLOCKED_BY_SUPPLIED_CONTRACT: manager-scoped expense read and create authorization; existing owner reader may return no records. Category vocabulary mismatch (kitchen_stock/cleaning vs Owner type groceries) unresolved, not silently remapped. Host storage, localization, full MSW scenarios, host stubs, harness, semantic tokens and legacy @ts-nocheck remain. Existing sample controls are not production features.

## 19. Rule Compliance Checklist (35+ Verification Items)

Structural checks documented; full canonical checklist and UI/UX release gate NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host route /frontend_manager/manager_finance/finance_expenses. Targeted command: npm run test -- src/app/frontend_manager/manager_finance/finance_expenses/manager_finance_expenses_manager_finance_expenses_manager_finance_expenses_tests/manager_finance_expenses.manager_finance_expenses_utils.test.ts. Fixture and utility manager_finance_expenses_tests exist. Standalone MSW handlers/scenarios, host-stubs and harness not established; do not fabricate HTTP endpoints.

## 21. Module Portability & Host Integration Guide

Copy only after approved manager read/write contract and host auth/tenant isolation. Validate existing categories, amount units and actor scope, then run manager_finance_expenses_mocks and integration manager_finance_expenses_tests. Do not activate retained create adapter without authorization.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. No 8/8 portability score or production ledger certification.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 17; physical page entries: page.tsx.
- Local regression files: manager_finance_expenses_tests/manager_finance_expenses.utils.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerSession.ts, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/components/ui/Pagination.tsx, src/lib/utils/formatters.ts.
- Remaining suppression candidates: 0; UI token candidates: 5.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
