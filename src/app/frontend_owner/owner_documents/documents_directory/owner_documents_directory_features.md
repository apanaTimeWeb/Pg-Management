# Owner Documents Directory — Feature Map

Status: STRUCTURAL_MIGRATION_COMPLETE for the sample leaf (S13A); domain navigation closure pending S13B. Baseline 7b46510ff3ed6b72376ffe395d13d4c6128f20c4.

- Main composes header, upload modal, tab/search filters and grid; card owns metadata and actions, with independent status and file icon components.
- Hook owns both five-record fixture lists, shared case-insensitive search by name/category/student name, property default tab, modal visibility and simulated upload. Upload prepends original generated ID, literal document name/category and Pending PDF metadata/date; student name is literal New Student. Uncontrolled fields and cancel/close semantics are unchanged; no file input, storage, validation or network operation exists.
- Filter, more, view, download, replace and archive buttons are present without handlers; Verified/Pending/Expired are display states, not verification operations. No new contracts.
- Student and property lists are separate sample collections, not linked to real student/property IDs. Inspected Student Directory detail/bill upload is invoice-scoped; OwnerStudents.getById returns an empty documents array. Property directory/detail/create and OwnerProperties interfaces have no Vault document integration in inspected sources. These remain in their owning domains.
- Route: canonical /frontend_owner/owner_documents/documents_directory; original /frontend_owner/documents forwards repeated and other query values. Sidebar remains on legacy redirect until S13B.
- API map empty; no service-backed Vault implementation identified in inspected sources. Existing adjacent service sources unchanged. React and lucide-react only; legacy classes retained. No runtime/build, backend, security, CI, full theme or delivery qualification.
