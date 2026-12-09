# Owner Staff — Domain Map

Status: PARTIAL — RBG-S07A.

## Ownership
Staff profiles, assignments, employment terms and roles. Existing Team service uses separate staff/user entities; Payroll disbursements remain a sibling domain. The legacy demo directory has local employee rows and is not a verified staff account provisioning flow.

## Candidate capability
- `staff_directory/`: legacy All Staff, Managers and Cooks screens consolidated as parameterized views of the same existing sample collection. Original role filters, form fields, creation defaults and UI retained.
- Existing service-backed `owner_team/` list, creation wizard, detail route and service remain intact for S07B or later bounded groups. No merge of demo rows with service-backed staff records and no new account creation exposure.
- Canonical typed navigation and temporary old URL redirects established. Query-specific active styling and verified authorization, API contracts, full docs, harness and runtime remain open.

Baseline: `f74c3593a2c64ea9951e3b27253b2d2394bcb42f`. Planned workload 17 paths. Source-based ownership candidate, not final qualification.
