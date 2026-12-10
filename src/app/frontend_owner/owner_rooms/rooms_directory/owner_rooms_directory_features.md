# Rooms directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Canonical service-based directory: search, filters, KPIs, table, add-room modal and dynamic detail with room actions, beds and students.
- Original room matrix/list view: room status, allocation modal, add-room modal and search. Preserved under query view=overview.
- Source baseline: `3b841e3e118c41654788784a594819b8f6777268`. Legacy import adapters and dynamic route redirect retained until branch-wide consumer closure. Root quarantine partial; shared service/storage and authorization contracts remain open.
- Original matrix exceeds 300 lines. Full schemas, MSW, tests, 22-section docs and runtime checks pending.

## RBG-S21F — Legacy shared property inventory demo seed
`owner_rooms_directory_mocks/fixtures/OwnerRoomsDirectorySeedFixtures.ts` owns the original 8 `spg_rooms` browser demo seed records as a fresh factory `createOwnerRoomsDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original array creation position and retains the original storage write. Exact property/room/bed/student IDs and relationships, ownership, timestamps, capacity, status, amounts and other existing fields are preserved wherever present. Existing directory views, separate UI samples and legacy services are unchanged; no new UI wiring, allocation logic, API/MSW contract or production aggregate asserted. Source-only.
