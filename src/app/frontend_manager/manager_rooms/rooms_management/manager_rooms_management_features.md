---
feature: "manager_rooms_management"
owner_role: "manager"
module_version: 1
manager_rooms_management_api_contract_source: "existing synchronous source; live contract not verified"
last_verified_date: "2026-12-11"
last_verified_commit: "040e177c8e43c0f1febafff47be688e754024230"
documentation_status: "partial-structural-migration"
portability_score: "NOT_VERIFIED"
---

# Rooms Management — Feature Map

## 1. Scope and Non-Scope (Module Purpose, System Context & Dependencies)

Manager reviews rooms, beds, room capacity, occupancy, vacant/reserved/maintenance/blocked status, room/student search and floor filters. Bed actions and transfer modal remain the original in-memory preview workflow, not persisted operations. No owner room CRUD, rent changes, financial settlements or check-out writes added. Host dependencies: ManagerPropertyContext and existing ManagerApi.

## 2. Screen Inventory & Component Responsibility Map

Main composes original header, Metrics (five capacity/status counts), Toolbar (floor and search), Grid (room and bed cards), BedActions drawer (maintenance, block, availability, transfer, check-out guidance), TransferModal (destination and reason). Original alternative Filters, KPIs and Table are preserved in manager_rooms_management_components/manager_rooms_management_views and remain inactive; their old detail link now selects the room by ID on the canonical screen. The read hook owns source snapshot and filters, actions hook owns preview controls; API adapter retains original mapping; local manager_rooms_management_types, schema, manager_rooms_management_constants and utilities isolate implementation.

- `manager_rooms_management_api/ManagerRoomsManagementApi.ts`
- `manager_rooms_management_components/ManagerRoomsManagementGrid.tsx`
- `manager_rooms_management_components/ManagerRoomsManagementMain.tsx`
- `manager_rooms_management_components/ManagerRoomsManagementMetrics.tsx`
- `manager_rooms_management_components/ManagerRoomsManagementToolbar.tsx`
- `manager_rooms_management_components/manager_rooms_management_modals/ManagerRoomsManagementBedActions.tsx`
- `manager_rooms_management_components/manager_rooms_management_modals/ManagerRoomsManagementTransferModal.tsx`
- `manager_rooms_management_components/manager_rooms_management_views/ManagerRoomsManagementFilters.tsx`
- `manager_rooms_management_components/manager_rooms_management_views/ManagerRoomsManagementKPIs.tsx`
- `manager_rooms_management_components/manager_rooms_management_views/ManagerRoomsManagementTable.tsx`
- `manager_rooms_management_url_config.ts`
- `manager_rooms_management_constants/ManagerRoomsManagementConstants.ts`
- `error.tsx`
- `manager_rooms_management_hooks/useManagerRoomsManagement.ts`
- `manager_rooms_management_hooks/useManagerRoomsManagementActions.ts`
- `loading.tsx`
- `manager_rooms_management_mocks/manager_rooms_management_fixtures/manager_rooms_management.fixtures.ts`
- `page.tsx`
- `manager_rooms_management_schemas/ManagerRoomsManagementSchemas.ts`
- `manager_rooms_management_tests/manager_rooms_management.manager_rooms_management_utils.test.ts`
- `manager_rooms_management_types/ManagerRoomsManagementTypes.ts`
- `manager_rooms_management_utils/ManagerRoomsManagementUtils.ts`

## 3. Navigation Contract & User Flows

Domain root redirects to /frontend_manager/manager_rooms/rooms_management preserving query parameters. Primary navigation remains Rooms & Beds; five secondary links use ?view=rooms|beds|occupancy|available|maintenance. Rooms/Beds/Occupancy intentionally show the existing combined room and bed grid and metrics; Available/Maintenance filter bed status without creating independent lifecycle modules. ?roomId selects a single existing room. /manager/rooms and /manager/rooms/:id redirect to canonical route. The source previously emitted a detail link but contained no room detail route. Transfer is an internal modal, not a submodule.

## 4. API Contract & UI Data Requirements

Existing synchronous host reads: manager_rooms_management_api.rooms.listByProperty(propertyId) → rooms; manager_rooms_management_api.beds.listByRoom(room.id) → beds; manager_rooms_management_api.managerOperations.listStudents(propertyId) → profile.id and user.name for occupancy. Existing fields: number, floor, sharing, rentPerBed, status, bed code/id/studentId. Maps to RoomData/BedData and validates the mapped view using the installed Zod. No verified network response envelope, endpoint or write contract; config API object intentionally empty.

## 5. Query Key Registry & Server State

React state for the legacy synchronous source. TanStack Query not migrated; no verified HTTP contract or query keys invented. Current source snapshot is local and must not be treated as authoritative server cache.

## 6. Mutation Inventory & Lifecycle Operations

Existing maintenance/block/availability/release state transformations and transfer between source/destination beds remain local. Transfer validates nonempty reason, occupied source and available destination. Source student ID/name cleared and destination set. Preview messaging now explicitly says no permanent transfer/audit record saved. Check-out action retains guidance, not a write. Persistent transfer, status update, history and permission contracts remain unverified.

## 7. Permissions and Role Rules

Existing Manager role shell and selected assigned property context. Backend enforcement NOT_VERIFIED; frontend view selection is not authorization. No new actor IDs or permission assumptions added.

## 8. State Ownership & Architecture Flow

Data hook owns rooms, load state, search and floor. No filtered-array-to-state feedback loop. Actions hook owns selected bed and transfer form, resets on property change. Main derives filtered display and keeps full snapshot for transfer options and occupancy; local updates survive filter changes until reload. Room and bed data not duplicated into a new global store.

## 9. Offline, Loading, Empty, and Error States

Existing route error/loading files preserved. Main has loading, no-property, retry error and grid empty states. Synchronous data mapping failure clears list and exposes safe retry. Offline, live permission failure and partial-data state not runtime-verified.

## 10. Security and PII Rules (Data Masking & Guards)

Existing browser-backed ManagerApi transitively imports Owner room/bed services. Student name/ID visible as original source; masking and server tenant isolation remain unverified. No new storage or PII logging; no fake audit success. Preview state is reset when property changes.

## 11. Accessibility Requirements (A11y)

Bed tiles now support Enter/Space and visible focus; transfer controls receive associated labels and close controls aria-label. Existing legacy theme, modal focus trap/restoration, ESC, keyboard behavior, 200% zoom and seven viewports require runtime audit.

## 12. Background Tasks & Realtime Events

No verified websocket, background task or realtime service. Existing screen is a snapshot and not claimed realtime.

## 13. Feature Flags & Tenant Settings

Existing property selection is the host dependency; no verified feature flags or tenant settings introduced.

## 14. Cache Invalidation & Consistency

Reload re-reads host source, discarding local preview changes. No query invalidation or backend reconciliation introduced.

## 15. Migration, Rollback & Edge Cases (AI Warnings)

Source commit 040e177c8e43c0f1febafff47be688e754024230. Existing room files moved into canonical folders. Main JSX extracted and local mutations reorganized. Legacy routes retained. Revert migration commit to restore original locations; no data migration. Room detail alias is a filtered room view, not a new detail implementation.

## 16. Test Coverage Map & Quality Gates

Added Vitest manager_rooms_management_tests covering room/student/floor filtering, available/maintenance filters, local status update, transfer and rejection of stale targets. Synthetic fixtures used only in manager_rooms_management_tests. Static path and line-count checks recorded separately. Host Vitest/build/typecheck/browser/E2E execution NOT_VERIFIED.

## 17. Architecture Exceptions (ADRs)

No approved architecture exception. Existing host aggregate API and legacy UI retained temporarily for source-preserving migration. These are not release waivers.

## 18. Known Contract Gaps & Bug Log

Persistent transfer/status/audit contract missing. Existing browser-backed host API and indirect Owner dependency remain; standalone MSW handlers/scenarios, harness, host stubs and locale integration not yet implemented. Legacy alternative views remain unused; UI semantic token audit and existing suppressions remain. Host package uses installed Zod 4 rather than the rulebook's locked Zod 3; no dependency changes made.

## 19. Rule Compliance Checklist (35+ Verification Items)

Root quarantine, named submodule, file-size ceiling, route configuration, docs and source inventory checked. Full 35+ item audit, API isolation, test execution and UI/UX release checklist remain NOT_VERIFIED.

## 20. Standalone Run, Mock & Test Harness

Host: npm run dev then open /frontend_manager/manager_rooms/rooms_management. Targeted test: npm run test -- src/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_manager_rooms_management_manager_rooms_management_tests/manager_rooms_management.manager_rooms_management_utils.test.ts. Synthetic local fixtures available. Standalone host-stubs/MSW/RTL harness absent; no isolated run claimed. Do not invent endpoints merely to simulate network errors.

## 21. Module Portability & Host Integration Guide

Submodule copy requires actual host ManagerPropertyContext and ManagerApi reads or approved equivalent adapter. Configure canonical routes, verify authorization and tenant data scope, run manager_rooms_management_tests and browser checks. Pure local utility manager_rooms_management_tests do not prove full portability.

## 22. Deliverables & Version History (8/8 Portability Score)

Structural migration v1. Portability NOT_VERIFIED; no 8/8 score or release certification. Scope is existing room/bed lifecycle, not wholesale backend implementation.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 22; physical page entries: page.tsx.
- Local regression files: manager_rooms_management_tests/manager_rooms_management.utils.test.ts.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_components/ManagerPropertyContext.tsx, src/app/frontend_manager/manager_lib/manager_api/ManagerApi.ts.
- Remaining suppression candidates: 0; UI token candidates: 11.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
