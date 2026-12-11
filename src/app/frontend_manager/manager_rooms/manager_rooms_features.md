# Manager Rooms — Domain Map

Status: structural migration, full compliance pending. Original source 040e177c8e43c0f1febafff47be688e754024230.

| Submodule | Responsibility |
|---|---|
| rooms_management | Room/bed directory, occupancy metrics, available/maintenance filters and local bed actions/transfer |

One autonomous submodule: same room/bed lifecycle and existing page. The other navigation labels are query-driven views; no artificial nano-modules. Shell layout owns navigation, domain page redirects to /frontend_manager/manager_rooms/rooms_management. Legacy listing and emitted detail links preserved by aliases. Standalone testability and backend entity alignment are not fully verified. No business feature deletion, live backend or runtime certification.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 3; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_constants/ManagerRoomsManagementConstants.ts, src/app/frontend_manager/manager_rooms/rooms_management/manager_rooms_management_url_config.ts.
- Remaining suppression candidates: 0; UI token candidates: 0.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
