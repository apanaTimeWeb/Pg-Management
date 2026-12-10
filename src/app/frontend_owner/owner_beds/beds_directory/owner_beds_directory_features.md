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
