# Rooms directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Canonical service-based directory: search, filters, KPIs, table, add-room modal and dynamic detail with room actions, beds and students.
- Original room matrix/list view: room status, allocation modal, add-room modal and search. Preserved under query view=overview.
- Source baseline: `3b841e3e118c41654788784a594819b8f6777268`. Legacy import adapters and dynamic route redirect retained until branch-wide consumer closure. Root quarantine partial; shared service/storage and authorization contracts remain open.
- Original matrix exceeds 300 lines. Full schemas, MSW, tests, 22-section docs and runtime checks pending.
