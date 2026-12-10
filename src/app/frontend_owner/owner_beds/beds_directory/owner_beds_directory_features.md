# beds_directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Source: `rooms_beds/beds/page.tsx` at `3b841e3e118c41654788784a594819b8f6777268`.
- Canonical route: `/frontend_owner/owner_beds/beds_directory`.
- Existing feature inventory: Bed directory, all/available/occupied/maintenance views, search, status filter, add-bed modal, export, details/edit controls.
- Open findings: Mock state and unwired controls remain; no fabricated backend contract.
- Four original pages are equivalent except initial status/title and create defaults; all are preserved via the view query. No independent occupancy contract established.
- Full five-gate qualification, API validation, MSW, tests, 22-section docs and runtime checks pending.

## RBG-S21F — Legacy shared property inventory demo seed
`owner_beds_directory_mocks/fixtures/OwnerBedsDirectorySeedFixtures.ts` owns the original 15 `spg_beds` browser demo seed records as a fresh factory `createOwnerBedsDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original array creation position and retains the original storage write. Exact property/room/bed/student IDs and relationships, ownership, timestamps, capacity, status, amounts and other existing fields are preserved wherever present. Existing directory views, separate UI samples and legacy services are unchanged; no new UI wiring, allocation logic, API/MSW contract or production aggregate asserted. Source-only.

## RBG-S22P — Legacy bed service internal separation
- `owner_beds_directory_utilities/OwnerBedsDirectoryCreateRecord.ts` owns the original spread-first record construction, bed ID, two independent ISO timestamp calls, actor fields and deletion flag. Generic actor-only input preserves caller room/property/code/status/student and extra fields without adding defaults or validation. Original public signature, typed assignment and suppression, insert and return remain in OwnerBeds.
- `OwnerBedsDirectoryListByRoom.ts` owns exact room equality, non-deleted filter and localeCompare code ordering with the original empty-string fallback. `OwnerBedsDirectoryListByProperty.ts` owns the direct property equality/non-deleted filter without sorting or room joins. Storage reads remain in OwnerBeds; getById and updateStatus stay unchanged, including original lookup fallback, status patch and actor/timestamp behavior. No independent reservation, allocation, checkout, deletion or audit method exists in this service; none is added.
- Existing Beds Directory UI uses separate local samples with title-case statuses; no service wiring. S21F 15-record seed remains untouched. S22B property bulk creation uses distinct direct writes and vacant status without explicit bed propertyId; S22C/S22O room initialization delegates to bedsApi with available status and propertyId, and room deletion checks lowercase occupied before soft-deletes. S22E OwnerStudents creation/checkout and Manager check-in maintain separate assignment, student relationship and status conventions. Dashboard uses its own room join. No status normalization or merge.
- Verified target-branch consumers include Rooms Main/Details, OwnerRooms delegated creation and deletion, ManagerApi and useManagerRooms. Existing public types, host contracts and consumer paths retained; exhaustive consumer closure not established. Exact inverse reconstruction against `a13532a71500a42e354a31e486ec7093ff239ed0`; source-only, no runtime/build/backend/security/CI qualification.
