# beds_directory — Migration record

Status: PARTIAL / NOT_VERIFIED

- Source: `rooms_beds/beds/page.tsx` at `3b841e3e118c41654788784a594819b8f6777268`.
- Canonical route: `/frontend_owner/owner_beds/beds_directory`.
- Existing feature inventory: Bed directory, all/available/occupied/maintenance views, search, status filter, add-bed modal, export, details/edit controls.
- Open findings: Mock state and unwired controls remain; no fabricated backend contract.
- Four original pages are equivalent except initial status/title and create defaults; all are preserved via the view query. No independent occupancy contract established.
- Full five-gate qualification, API validation, MSW, tests, 22-section docs and runtime checks pending.
