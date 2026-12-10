# Rooms directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Canonical service-based directory: search, filters, KPIs, table, add-room modal and dynamic detail with room actions, beds and students.
- Original room matrix/list view: room status, allocation modal, add-room modal and search. Preserved under query view=overview.
- Source baseline: `3b841e3e118c41654788784a594819b8f6777268`. Legacy import adapters and dynamic route redirect retained until branch-wide consumer closure. Root quarantine partial; shared service/storage and authorization contracts remain open.
- Original matrix exceeds 300 lines. Full schemas, MSW, tests, 22-section docs and runtime checks pending.

## RBG-S21F — Legacy shared property inventory demo seed
`owner_rooms_directory_mocks/fixtures/OwnerRoomsDirectorySeedFixtures.ts` owns the original 8 `spg_rooms` browser demo seed records as a fresh factory `createOwnerRoomsDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original array creation position and retains the original storage write. Exact property/room/bed/student IDs and relationships, ownership, timestamps, capacity, status, amounts and other existing fields are preserved wherever present. Existing directory views, separate UI samples and legacy services are unchanged; no new UI wiring, allocation logic, API/MSW contract or production aggregate asserted. Source-only.

## RBG-S22C — Legacy room service internal separation
Baseline: e06ee45777618c19560413b76d6f0c65b17c63e1. Canonical Rooms Directory Main uses roomsApi.listByProperty/create and bedsApi.listByRoom; Details uses roomsApi.getById/updateStatus/delete and bedsApi.listByRoom/updateStatus; host contracts retain both original service paths. Existing Room and RoomStatus public types and roomsApi stay at their original path; exhaustive consumer closure remains pending.

- `owner_rooms_directory_utilities/OwnerRoomsDirectorySort.ts` owns the exact existing floor-first and locale-sensitive room-number comparator. Original read, property/deletion filter and sort call order remain in OwnerRooms.
- `owner_rooms_directory_api/OwnerRoomsDirectoryGenerateBeds.ts` owns the original single-room automatic bed loop, called immediately after the original room insert and before the existing creation audit. The same bedsApi object is supplied by the host, preserving method receiver, original sharing loop, code generation, property/room relationship, available status, actor ID, and delegated ID/timestamp/storage behavior. No new import of another leaf or new transport. Existing ts-nocheck scope retained for the extracted block.
- `owner_rooms_directory_types/OwnerRoomsDirectoryInitializationTypes.ts` owns minimal helper input/host-dependency contracts, not duplicate Room or Bed public contracts.

The original create record, return, update, exact lowercase occupied deletion guard, bed soft-delete sequence, room soft-delete and both audit blocks remain in the original service. OwnerBeds and S22B property bulk room/bed initialization are byte-identical; do not merge these workflows (property bulk initialization writes directly with distinct defaults/statuses/shapes, single-room creation delegates to bedsApi). Existing status-case differences and lack of rollback are preserved, not corrected. No public-path relocation, new facade, alias, duplicate implementation, validation, route, backend, security or CI work. Source reconstruction and tree comparison only; runtime/build and full portability qualification remain unverified.
