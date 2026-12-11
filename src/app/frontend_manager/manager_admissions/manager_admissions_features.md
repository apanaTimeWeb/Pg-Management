# Manager Admissions — domain map

Status: structural migration; full compliance pending. Source commit: 9dacdae81b2b0a2502e7c605a0f6c0185668850c.

| Submodule | Ownership |
|---|---|
| admissions_applications | Existing candidate pipeline, stage filters, details and local actions |
| admissions_enquiries | Existing lead pipeline, lost leads, forms and contact actions |

Default route /frontend_manager/manager_admissions/admissions_applications. Domain layout owns navigation only. Existing application statuses are internal filters rather than separate lifecycle modules. Legacy placeholder retained as inactive component; real existing enquiry implementation wired to the canonical page. No live backend or runtime certification.

## Major Batch 3 — verified source inventory at 33efd14 plus this candidate

- Owned source files: 3; physical page entries: page.tsx.
- Local regression files: none.
- Direct tracked external module targets (observed, not automatically approved): src/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_constants/ManagerAdmissionsApplicationsConstants.ts, src/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_url_config.ts, src/app/frontend_manager/manager_admissions/admissions_enquiries/manager_admissions_enquiries_url_config.ts.
- Remaining suppression candidates: 0; UI token candidates: 0.
- Current evidence supersedes earlier historical verification status only where explicitly tested. Standalone runtime, backend authorization and browser accessibility are NOT_VERIFIED. No API endpoint or workflow invented.
