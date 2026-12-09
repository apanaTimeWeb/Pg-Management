# Owner Complaints Tickets — Forbidden Patterns
- No duplicate sample table/fixture implementation in route files; use direct absolute imports into canonical leaf.
- No separate submodules for sample assignment/history views or Raise Complaint modal.
- No invented API paths, MSW responses, permissions, status transitions, persistence or functional edit actions.
- Preserve exact predefined insertion and original no-op controls. Do not silently substitute sample data for existing data-backed Complaint Oversight.
- No direct imports from other feature domains. No new sidebar or global theme changes here.
- Source-only structural scope; do not assert runtime, backend, standalone or accessibility qualification.

### S08B
All Oversight business code belongs inside complaints_tickets. Do not create a separate chart, filter, status or detail submodule. Keep local data-backed Oversight distinct from sample fixtures. Do not modify storage keys, property selection, status transitions, chart behavior, host session helper or existing routes during relocation. Temporary compatibility export only until reference closure. No new API, backend/security audit, runtime or CI work.

### S08C
Do not reintroduce business components at domain root, duplicate route bodies, hardcoded old complaint destinations or per-view submodules. Legacy entry points only redirect using the typed helper and original fixed view. Preserve sample and Oversight source behavior; no removal of unverified compatibility export. Do not alter unrelated sidebar groups or Maintenance. No runtime certification.
