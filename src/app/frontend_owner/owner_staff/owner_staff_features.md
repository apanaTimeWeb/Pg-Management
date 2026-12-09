# Owner Staff — Domain Map

Status: PARTIAL — RBG-S07A, RBG-S07B and RBG-S07C.

## Ownership
Staff profiles, assignments, employment terms and roles. Existing Team service uses separate staff/user entities; Payroll disbursements remain a sibling domain. The legacy demo directory has local employee rows and is not a verified staff account provisioning flow.

## Candidate capability
- `staff_directory/`: legacy All Staff, Managers and Cooks screens consolidated as parameterized views of the same existing sample collection. Original role filters, form fields, creation defaults and UI retained.
- Service-backed Team list relocated in S07B as `staff_directory/?view=team` with local main, filter and card components. Existing `/frontend_owner/owner_team` entry redirects while retaining search/pagination query parameters. Sample views remain separate. Creation wizard, details and Team service untouched for later bounded groups; legacy create/detail links retained, not verified working. No new sidebar exposure while authentication/provisioning blockers remain.
- Canonical typed navigation and temporary old URL redirects established. Query-specific active styling and verified authorization, API contracts, full docs, harness and runtime remain open.

Baseline: `f74c3593a2c64ea9951e3b27253b2d2394bcb42f`. Planned workload 17 paths. Source-based ownership candidate, not final qualification.

RBG-S07B baseline: `01dd9364f90010bced2ae6bfa9ca8ed6f7974bfb`. Planned workload: 11 changed paths. Source-level preservation only; no backend, authorization or runtime verification claim.

RBG-S07C: Staff Details relocated to `staff_directory/[id]` as a detail route of the same staff entity, with four existing presentation sections extracted. Existing actual legacy dynamic route redirects with query parameters; compatibility import retained. Back-to-Team controls use canonical typed navigation. Existing Team card's unverified /owner/team/:id alias and create links intentionally untouched: existing details service lookup is not owner-scoped, and client-side session/tenant enforcement is not a verified security boundary. No new sidebar, alias or card-link activation. Creation wizard and Team service unchanged.

Baseline: `a959426aa8e98a96e4a8df56d9b5fb7ba9d4161f`. Planned 13 changed paths. Partial source-level relocation; production access and authorization NOT_VERIFIED.

S07C verification follow-up: source reconstruction passed for all four extracted detail panels and the main body (after intentional back-link substitution). Seven isolated URL/legacy redirect cases passed; two prefixed regression specs added. No React/service/route behavior changes or new access exposure. Cumulative planned S07C scope: 16 distinct paths out of 18. Full application build, Vitest, runtime, authorization and autonomy remain NOT_VERIFIED; Vercel failed on the baseline and checkpoint. See the leaf verification record.
