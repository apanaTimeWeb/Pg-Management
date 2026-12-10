# Owner Notification Inbox — Feature Map

Status: STRUCTURAL_MIGRATION_COMPLETE — S17A1–S17A2 (Inbox leaf source scope). Baseline d9faf3a6bb9e002636f39290416dce6ca698727e.

- All ten original fixtures in original order, two unread flags, titles/types/descriptions/times/icons/colors and channel arrays unchanged. All/Unread only local state and filtering retained; unread badge remains the original static 2.
- Main composes sidebar filters/categories, list header, list/card, channel icons and empty state. Six original category buttons, card pointer styling and Mark all as read remain unwired. Five delivery icon variants and null fallback preserved; no actual delivery implied by fixture metadata. Domain layout retains shared Notification Center heading and tabs.
- Preferences has independent locked in-app and uncontrolled channel switches/alert save. Notices owns sample publish and stored spg_notices/spg_broadcast_history workflows; no actual dispatch contract. Profile notification tab and PG settings notification tab remain placeholders. Dashboard operational alerts use dashboard metrics and executive alerts are samples; role header bell is unwired. No source connection to Inbox fixtures.
- Targeted scan of all 26 Owner API source files found no notification reader or read-state operations by searched symbols; shared storage keys has notices/broadcasts but no notification key. StudentOperations.getNotifications is consumed by useStudentNotifications, and Manager notifications hook owns its own state. Neither is an Owner inbox contract. No service relocation or invented delivery/persistence.
- Source-only; no runtime/build/backend/security/CI or full qualification. Default-branch code search cannot establish exhaustive target-branch consumer closure.

## S17A2 — Leaf closure
Canonical owner_notifications_inbox_url_config.ts holds unchanged page and legacy redirect constants plus empty API map. Prefixed contracts retains original no-host-import stub. Sidebar, domain default/layout and Next redirect use canonical config. No new alias, events, read-state persistence, category handling or mark-all functionality. Existing Preferences route remains independent; domain composition/query forwarding deferred to S17C. Targeted consumer inspection only.

## S17C — Domain reconciliation
The domain owns the shared header, links, canonical route aggregation and query-preserving default Inbox redirect. Sidebar recognizes both leaves; role header bell remains static/inert in owner_navigation. Inbox sources, route, fixtures and filtering unchanged. No new read-state or delivery contract; source-only closure.
