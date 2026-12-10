# Properties directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Canonical service-based directory and original mock overview (query view=overview) preserve their distinct existing presentations.
- Internal create wizard: BasicInfo, Location, Config, Amenities, Photos and existing submission. Dynamic detail: pricing rules, assigned managers, counts, deletion and existing navigation.
- Source baseline: `3b841e3e118c41654788784a594819b8f6777268`. Existing host service imports and authorization/storage limitations remain open. Legacy import adapters and route redirects retained until branch-wide consumer verification; root quarantine remains partial.
- Original mock overview exceeds 300 lines. Complete schema, API, MSW, tests and 22-section documentation pending.

## RBG-S21F — Legacy shared property inventory demo seed
`owner_properties_directory_mocks/fixtures/OwnerPropertiesDirectorySeedFixtures.ts` owns the original 2 `spg_properties` browser demo seed records as a fresh factory `createOwnerPropertiesDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original array creation position and retains the original storage write. Exact property/room/bed/student IDs and relationships, ownership, timestamps, capacity, status, amounts and other existing fields are preserved wherever present. Existing directory views, separate UI samples and legacy services are unchanged; no new UI wiring, allocation logic, API/MSW contract or production aggregate asserted. Source-only.
