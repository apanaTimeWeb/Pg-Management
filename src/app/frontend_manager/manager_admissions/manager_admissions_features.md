# Manager Admissions — domain map

Status: structural migration; full compliance pending. Source commit: 9dacdae81b2b0a2502e7c605a0f6c0185668850c.

| Submodule | Ownership |
|---|---|
| admissions_applications | Existing candidate pipeline, stage filters, details and local actions |
| admissions_enquiries | Existing lead pipeline, lost leads, forms and contact actions |

Default route /frontend_manager/manager_admissions/admissions_applications. Domain layout owns navigation only. Existing application statuses are internal filters rather than separate lifecycle modules. Legacy placeholder retained as inactive component; real existing enquiry implementation wired to the canonical page. No live backend or runtime certification.
