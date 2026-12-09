# Owner Staff — Domain Map

Status: PARTIAL — RBG-S07A and RBG-S07B.

## Ownership
Staff profiles, assignments, employment terms and roles. Existing Team service uses separate staff/user entities; Payroll disbursements remain a sibling domain. The legacy demo directory has local employee rows and is not a verified staff account provisioning flow.

## Candidate capability
- `staff_directory/`: legacy All Staff, Managers and Cooks screens consolidated as parameterized views of the same existing sample collection. Original role filters, form fields, creation defaults and UI retained.
- Service-backed Team list relocated in S07B as `staff_directory/?view=team` with local main, filter and card components. Existing `/frontend_owner/owner_team` entry redirects while retaining search/pagination query parameters. Sample views remain separate. Creation wizard, details and Team service untouched for later bounded groups; legacy create/detail links retained, not verified working. No new sidebar exposure while authentication/provisioning blockers remain.
- Canonical typed navigation and temporary old URL redirects established. Query-specific active styling and verified authorization, API contracts, full docs, harness and runtime remain open.

Baseline: `f74c3593a2c64ea9951e3b27253b2d2394bcb42f`. Planned workload 17 paths. Source-based ownership candidate, not final qualification.

RBG-S07B baseline: `01dd9364f90010bced2ae6bfa9ca8ed6f7974bfb`. Planned workload: 11 changed paths. Source-level preservation only; no backend, authorization or runtime verification claim.
