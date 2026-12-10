# Students — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Search, filters, onboarding modal, profile overview tabs, status actions, dynamic detail, mark notice/checkout, invoices and bill upload modal preserved. Restored missing imports for studentsApi and propertiesApi from existing sources. 383-line overview and 312-line detail exceed component ceiling. No verified backend contracts or runtime verification.

Service directory, detailed mock overview, four identical status pages and dynamic detail retained. Legacy adapters and route redirects remain until consumer closure. Cross-role StudentMember/studentOperationsApi imports, finance mutation coupling and browser storage remain open.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.

## RBG-S21G — Legacy shared directory demo seed
`owner_students_directory_mocks/fixtures/OwnerStudentsDirectorySeedFixtures.ts` owns the original 10 `spg_students` browser demo seed records as a fresh factory `createOwnerStudentsDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original array creation position and retains the original storage write. Record expressions, IDs, relationships, assignments, roles/statuses, financial fields and timestamps remain exact wherever present. Existing directory data consumers, sample fixtures and legacy services remain separate and unchanged. Shared spg_owners and spg_users identity records remain in the host because the existing authentication, student, staff and owner-lifecycle services consume overlapping collections; no feature-exclusive identity ownership or new provisioning contract is asserted. No additional linked identities, field normalization, API/MSW integration or business behavior introduced. Source-only.

## RBG-S22E — Legacy student service internal separation
Baseline: 8da89464cee5c3fcb53e132b14e8d67b4c1a5fa4. Canonical Students Directory Main invokes seedMocksIfEmpty/listByOwner; AddModal invokes create; Details invokes getById/markNotice/checkout. Host contract continues to import studentsApi from the existing public path. The legacy service remains the actual browser-store orchestration, not a facade.

- `owner_students_directory_utilities/OwnerStudentsDirectoryProfileProjection.ts` owns the exact original user-only fallback and property-scoped profile/user join, original order and predicates, fallback status, numeric/default expressions, missing user handling and timestamp expressions. Called after the original three collection reads and owner property filter.
- `owner_students_directory_utilities/OwnerStudentsDirectoryCreateProfile.ts` owns the exact original student-profile record construction, profile ID generation, fields and date/default expressions. Called after user insertion, before profile insertion; returns the original profileId and newProfile separately, preserving subsequent allocation and return expressions.
- `owner_students_directory_types/OwnerStudentsDirectoryProfileInputs.ts` owns minimal helper inputs, retaining legacy loose any values rather than inventing stricter validation or a public DTO. No duplicated full record contract.

Existing exact email check, user creation including credential/default and role/status, user/profile/bed write sequence, profile/room/bed relationships, getById return (including empty documents), no-op seedMocksIfEmpty, markNotice and checkout implementation remain in OwnerStudents. Shared seed host and fixtures, OwnerAuth/OwnerSession, other-role consumers and existing sample views are untouched. Existing property filter without deletion check, fallback/join scoping limitations, ignored lifecycle owner argument, exact-case status and checkout 'Vacant' versus create 'occupied', absent rollback, loose storage and credential handling remain existing debt, not repaired or qualified. No new API/MSW, validation, alias, facade, route or business behavior. Source-only reconstruction and complete tree comparison; no runtime/build/backend/security/CI. Public-path relocation and exhaustive consumer closure remain pending.
