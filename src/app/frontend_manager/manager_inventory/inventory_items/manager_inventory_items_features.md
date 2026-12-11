# Inventory Items — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Existing active stored inventory item screen only; original Current Stock, Stock In/Out, Damage & Lost, Purchase Requests tabs and modal lifetime preserved. Kitchen requests and batch records differ in lifecycle and tables; they are independent ownership candidates, not merged business aggregates. Existing mixed hook and inactive views retained pending independent source/consumer closure. No new route activating them.

## 2. Screen Inventory & Component Responsibility Map

- `manager_inventory_items_components/ManagerInventoryItemsHeader.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsNavigation.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsFilters.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsStockTable.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsPlaceholder.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsStockOutModal.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsPurchaseRequestModal.tsx`
- `manager_inventory_items_components/ManagerInventoryItemsMain.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsAlerts.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsBatches.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsKPIs.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsLive.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsRequests.tsx`
- `manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsLegacyTabs.tsx`
- `manager_inventory_items_hooks/useManagerInventoryItems.ts`
- `manager_inventory_items_types/ManagerInventoryItemsTypes.ts`
- `page.tsx`
- `error.tsx`
- `loading.tsx`
- `manager_inventory_items_url_config.ts`

## 3. Navigation Contract & User Flows

Canonical /frontend_manager/manager_inventory/inventory_items; default stock tab and original category/search preserved. Legacy short and role URLs redirect with query values retained. Existing view queries are not consumed by the active screen; no new behavior. Dashboard old link resolves through alias.

## 4. API Contract & UI Data Requirements

Existing hook reads in exact sequence: api.managerOperations.listInventory(property), StaffStockRequests.getByProperty(property) excluding verified, StaffStock.stockBatchesApi.getByProperty(property). Manager and Staff share INVENTORY but differ in deletion filtering, sort, threshold field and ID defaults. KITCHEN_REQUESTS and STOCK_BATCHES separate. No new API or data contracts.

## 5. Query Key Registry & Server State

React local state and existing useManagerUrlPagination; no server query registry.

## 6. Mutation Inventory & Lifecycle Operations

Existing dormant handlers update quantity (Math.max floor via managerOperations), add stock, and markPurchased (positive parseInt cost, quantity/date fallback). Staff markPurchased updates request then creates OwnerFinance expense. Staff verifyReceipt updates request then inserts batch then updates/adds live stock. No service change. Active Stock Out confirmation and Send to Owner only close modal. Stock In/Damage buttons disconnected. Alert request handler inserts a zero-quantity inventory item, not a request; retained inactive defect.

## 7. Permissions and Role Rules

Existing manager shell, property context and hardcoded manager-1 actor. No verified server permission or Owner approval contract; modal wording only.

## 8. State Ownership & Architecture Flow

Original mixed hook unchanged except identifier/import/client directive; property reload and pagination reset retained. Original state, filter expressions, threshold check, category icons and event handlers retained in Main; pure JSX extracted.

## 9. Offline, Loading, Empty, and Error States

Existing loading/error boundaries moved; alternate empty states retained. No runtime audit.

## 10. Security and PII Rules (Data Masking & Guards)

No new writes, logs, personal data or authorization. Existing mock actor and cross-role imports are gaps.

## 11. Accessibility Requirements (A11y)

Original JSX preserved; focus, keyboard, contrast, motion and responsive checks not executed.

## 12. Background Tasks & Realtime Events

No new background tasks or realtime.

## 13. Feature Flags & Tenant Settings

No new settings or feature flags.

## 14. Cache Invalidation & Consistency

Original reload after mutations, no new cache behavior.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Baseline 68ea87a9b8c7; revert batch to roll back; no data migration. Preserve mixed hook read order and modal inputs.

## 16. Test Coverage Map & Quality Gates

Static source reconstruction/import/tree comparison; no build/typecheck/lint/runtime.

## 17. Architecture Exceptions (ADRs)

Independent request procurement lifecycle and batch ownership remain unresolved; shared mixed hook retained rather than changing read/mutation behavior. Legacy inactive UI, type contracts and shared Staff/Owner/Manager service dependencies retained. No approved waiver.

## 18. Known Contract Gaps & Bug Log

CONTRACT_MISSING: actual active stock-in/out, damage/loss ledger, purchase submission and approval, query-tab wiring. Existing threshold vs lowStockThreshold mismatch, undefined InventoryCategory type assertion under ts-nocheck, fixed Recent Batches KPI=5 and alert insert defect retained. Existing OwnerFood transitive import blocker outside scope.

## 19. Rule Compliance Checklist (35+ Verification Items)

Canonical route/category folders, docs, no invented writes. Full compliance NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

No fabricated fixtures/MSW. Original stored reads and inactive controls preserved.

## 21. Module Portability & Host Integration Guide

ManagerApi, selected property, pagination, StaffStockRequests/StaffStock, shared storage and OwnerFinance dependency retained. Portability NOT_VERIFIED.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1; independent ownership and portability NOT_VERIFIED.


## E.02c.1 — Inventory implementation ownership

`manager_manager_inventory_items_api/ManagerInventoryItemsApi.ts` owns the original listInventory, updateInventory and addInventoryItem arrow functions. Existing managerOperationsApi object imports the same bodies and exposes the same property names/order. Existing quantity floor, threshold fields, IDs, timestamps, actor and deletion filtering unchanged; no Staff service merge, hook/route activation or new direct consumer. Aggregate and cross-role dependencies remain documented gaps. Full compliance NOT_VERIFIED.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 22; physical page entries: page.tsx.
- Local regression files: manager_inventory_items_tests/ManagerInventoryItemsApi.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_components/manager_hooks/useManagerUrlPagination.ts, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts, src/app/frontend_staff/staff_lib/staff_api/StaffStock.ts, src/app/frontend_staff/staff_lib/staff_api/StaffStockRequests.ts, src/lib/storage/db.ts, src/lib/storage/keys.ts, src/lib/utils/id.ts.
- Remaining suppression candidates: 2; UI token candidates: 13.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.

## Minor remediation Batch 1

Removed nonexistent category assertion; typed the inactive live-view form without activating it or changing numeric parsing.
