# Students — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Search, filters, onboarding modal, profile overview tabs, status actions, dynamic detail, mark notice/checkout, invoices and bill upload modal preserved. Restored missing imports for studentsApi and propertiesApi from existing sources. 383-line overview and 312-line detail exceed component ceiling. No verified backend contracts or runtime verification.

Service directory, detailed mock overview, four identical status pages and dynamic detail retained. Legacy adapters and route redirects remain until consumer closure. Cross-role StudentMember/studentOperationsApi imports, finance mutation coupling and browser storage remain open.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.
