# Students — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Search, filters, onboarding modal, profile overview tabs, status actions, dynamic detail, mark notice/checkout, invoices and bill upload modal preserved. Restored missing imports for studentsApi and propertiesApi from existing sources. 383-line overview and 312-line detail exceed component ceiling. No verified backend contracts or runtime verification.

Service directory, detailed mock overview, four identical status pages and dynamic detail retained. Legacy adapters and route redirects remain until consumer closure. Cross-role StudentMember/studentOperationsApi imports, finance mutation coupling and browser storage remain open.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.

## RBG-S21G — Legacy shared directory demo seed
`owner_students_directory_mocks/fixtures/OwnerStudentsDirectorySeedFixtures.ts` owns the original 10 `spg_students` browser demo seed records as a fresh factory `createOwnerStudentsDirectorySeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original array creation position and retains the original storage write. Record expressions, IDs, relationships, assignments, roles/statuses, financial fields and timestamps remain exact wherever present. Existing directory data consumers, sample fixtures and legacy services remain separate and unchanged. Shared spg_owners and spg_users identity records remain in the host because the existing authentication, student, staff and owner-lifecycle services consume overlapping collections; no feature-exclusive identity ownership or new provisioning contract is asserted. No additional linked identities, field normalization, API/MSW integration or business behavior introduced. Source-only.
