# Manager Rooms — Domain Map

Status: structural migration, full compliance pending. Original source 040e177c8e43c0f1febafff47be688e754024230.

| Submodule | Responsibility |
|---|---|
| rooms_management | Room/bed directory, occupancy metrics, available/maintenance filters and local bed actions/transfer |

One autonomous submodule: same room/bed lifecycle and existing page. The other navigation labels are query-driven views; no artificial nano-modules. Shell layout owns navigation, domain page redirects to /frontend_manager/manager_rooms/rooms_management. Legacy listing and emitted detail links preserved by aliases. Standalone testability and backend entity alignment are not fully verified. No business feature deletion, live backend or runtime certification.
