# Properties directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Canonical service-based directory and original mock overview (query view=overview) preserve their distinct existing presentations.
- Internal create wizard: BasicInfo, Location, Config, Amenities, Photos and existing submission. Dynamic detail: pricing rules, assigned managers, counts, deletion and existing navigation.
- Source baseline: `3b841e3e118c41654788784a594819b8f6777268`. Existing host service imports and authorization/storage limitations remain open. Legacy import adapters and route redirects retained until branch-wide consumer verification; root quarantine remains partial.
- Original mock overview exceeds 300 lines. Complete schema, API, MSW, tests and 22-section documentation pending.

## RBG-S21F — Legacy shared property inventory demo seed
`owner_properties_directory_mocks/fixtures/OwnerPropertiesDirectorySeedFixtures.ts` owns the original 2 `spg_properties` browser demo seed records as a fresh factory `createOwnerPropertiesDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original array creation position and retains the original storage write. Exact property/room/bed/student IDs and relationships, ownership, timestamps, capacity, status, amounts and other existing fields are preserved wherever present. Existing directory views, separate UI samples and legacy services are unchanged; no new UI wiring, allocation logic, API/MSW contract or production aggregate asserted. Source-only.

## RBG-S22B — Legacy property creation internal separation
Baseline: d3d2e174e26435c484833ab8c16a2a46b672fcd3. The canonical Properties Directory create wizard invokes existing propertiesApi.create; service directory calls listByOwner, detail calls getById, and role PropertyContext calls listByOwner. Host contract also directly references propertiesApi. Existing public OwnerProperties.ts, OwnerRead.ts, OwnerTypes.ts and OwnerCreate export remain at their existing paths; no new facade, alias or re-export.

- `owner_properties_directory_utilities/OwnerPropertiesDirectoryPlannedBeds.ts` owns the exact new-bed-count projection used by the existing subscription check (positive explicit counts, weighted sharing, floors fallback). It receives the original input object, with no reads or writes.
- `owner_properties_directory_api/OwnerPropertiesDirectoryGenerateRooms.ts` owns the original optional room/bed initialization block. Existing direct db inserts, createId calls, timestamp expressions, explicit count order 1/2/3, sequential room numbering, bed code fallback, floor fallback and distinct record shapes are retained; invoked once after original property insertion and before original audit block. Existing ts-nocheck scope is carried to the extracted code; no new diagnostic qualification is claimed.
- `owner_properties_directory_types/OwnerPropertiesDirectoryInitializationTypes.ts` owns minimal structural helper inputs, not replacement public Property or creation DTO contracts.

Original owner resolution, subscription lookup and limits, existing bed read/filter, plan matching/fallback, slug and property defaults, property insert, audit block and return remain in OwnerCreate. Existing audit detail expression references malformed newPro(p as any).name; retained exactly as pre-existing defect, not repaired or claimed successful. Existing missing/deleted filters, cross-role plans dependency, mixed room record shape and no rollback behavior remain unchanged; no business logic fix. OwnerRead filters and getById behavior remain byte-identical. Source-only reconstruction and tree comparison; no runtime, build, backend, security or CI. Public service/type relocation and full qualification remain pending exhaustive consumer closure.
