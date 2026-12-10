# Owner Complaints — Domain Map

**Migration status:** S08C — STRUCTURAL_MIGRATION_COMPLETE (Owner domain scope).
S08C baseline: 26c62ced87351f859aebcb60f151fdb95aea6d13.

## Ownership
One canonical capability: `complaints_tickets/`. Complaint sample, assignments, history, existing browser-store Oversight and read-only Complaint Log are five views of the same ticket lifecycle, not four submodules. All business implementation belongs to the leaf. Maintenance remains a separate domain, structurally migrated in S09D.

## Route map
| Entry | Destination/view |
|---|---|
| /frontend_owner/owner_complaints | redirect to canonical ?view=oversight (original root behavior) |
| /frontend_owner/owner_complaints/complaints_tickets | sample complaints default |
| canonical ?view=complaints | sample complaints |
| canonical ?view=assignments | sample assignments |
| canonical ?view=history | sample history |
| canonical ?view=oversight | existing Oversight |
| canonical ?view=log | read-only Complaint Log |
| /frontend_owner/complaints_maintenance/complaints | redirect to canonical ?view=complaints |
| /frontend_owner/complaints_maintenance/assignments | redirect to canonical ?view=assignments |
| /frontend_owner/complaints_maintenance/history | redirect to canonical ?view=history |
| /frontend_owner/complaints_maintenance/maintenance | redirects to canonical preventive sample (S09D2) |

Legacy redirects force the original view and retain unrelated query parameters, including repeated values. Domain layout contains five view links. OwnerLayout imports the typed URL config, updates only three complaint sidebar links and scopes query-aware highlighting to the Complaints & Maint. group; Maintenance link was subsequently migrated to the canonical preventive sample in S09D2. Dashboard quick action and its URL config now use the canonical complaint destination. No other navigation behavior intentionally changed.

## Canonical ownership and structure
The domain root contains only page.tsx, layout.tsx, its documentation trio and the single complaints_tickets leaf. The page redirects to Oversight; layout is navigation and children only. No business component facade remains. The leaf owns the following artifacts:

| Owner-local path (relative to complaints_tickets/) | Responsibility |
|---|---|
| page.tsx | Route entry delegates selection to canonical Main |
| owner_complaints_tickets_url_config.ts | One root URL contract; route strings and empty verified API map |
| owner_complaints_tickets_components/ | Twelve UI files: canonical Main and Sample, Oversight and Log views |
| owner_complaints_tickets_hooks/ | Three state/orchestration hooks |
| owner_complaints_tickets_constants/ | Oversight and Log static configuration |
| owner_complaints_tickets_types/ | Existing UI and local record types |
| owner_complaints_tickets_mocks/fixtures/ | Three original sample ticket rows |
| owner_complaints_tickets_utilities/ | Route view resolution and fixed-view redirect helper |
| owner_complaints_tickets_contracts/ | Host contracts and integration checklist |
| owner_complaints_tickets_features.md, _forbidden.md, _theme_contract.md | Leaf documentation trio |

## Source closure evidence
All 14 original business source files from 6a5095f55ebe0db5e20113b40bf083a6baa53521 were compared to their renamed counterparts at fd6e39b10033ba654d45f6b3eeab9329bbd85621: four identical blob hashes and ten exact text matches after substituting only the known import paths. No sample/Oversight business behavior was modified by the naming follow-ups. At the historical S08 checkpoint the maintenance route remained unchanged; S09D2 subsequently redirects it to canonical preventive sample. At pinned tree f4c1cf095c696de501f52342925cca1b209a21bd, all 400 TS/JS-family source files outside the complaint domain under frontend_owner were read; only existing route/config consumers were found, no legacy facade or old business-folder consumer. Domain imports inspected separately. Other roles/repository-wide references were not exhaustively scanned; cross-role business imports are prohibited. Legacy component facade removed; three legacy route-only redirects deliberately retained to preserve public URLs.

See `complaints_tickets/owner_complaints_tickets_contracts/owner_complaints_tickets_integration_guide.md` for the final structural checklist.

## Historical checkpoints
- S08A: sample consolidation — 18 physical paths — 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f.
- S08B: Oversight relocation — 18 physical paths — 26c62ced87351f859aebcb60f151fdb95aea6d13.
- S08C: shell, redirects, navigation and documentation — 18 physical paths — 6a5095f55ebe0db5e20113b40bf083a6baa53521.
- S08C follow-up 1: root URL configuration and route utilities — 15 physical paths — 8cb4cfd89fe138ac04d238a9e9f511d43d2f89bd.
- S08C follow-up 2: Oversight folder and legacy export removal — 17 physical paths — bf9599a4efe49ac5af29a806d39d31b92e7d8e18.
- S08C follow-up 3: sample components, hooks, fixture folders — 17 physical paths — 043dacc920499fcc38c602d3c5d5d09183986b34.
- S08C follow-up 4: constants and types naming — 16 physical paths — 8b61ceaab6895b24f794965182ae7e27b56dd521.
- S08C final follow-up: prefixed contract folder and domain/leaf documentation reconciliation — 10 physical paths. Every follow-up is a separate bounded commit; cumulative migration is not a single 18-path batch.

## Scope boundary
Structural migration is complete for the Owner Complaints domain and canonical leaf within the requested scope. This is not full rulebook, runtime, standalone, API, security, accessibility, theme, CI or release qualification. Existing browser-store/session/property/chart dependencies, sample no-op controls, literal palette and local persistence behavior remain intentional legacy constraints; no new backend or mock contract was invented. Installed Next.js guide inspection was unavailable; existing framework patterns were preserved. Owner Maintenance was subsequently migrated in S09D.

### S09D1 — Existing Maintenance Complaint Log ownership
The read-only Complaint Log formerly embedded in OwnerMaintenanceMain is now owned by complaints_tickets. Canonical ?view=log mounts LogMain -> LogTable; the mixed Maintenance composition consumes the same hook/table and total count. Existing spg_complaints read, exact property match, deleted exclusion, row rendering, priority/status formatting, date and empty state remain distinct from Oversight. Log is read-only, no new API or mutation. Existing sample and Oversight behavior unchanged. The separate Management route group is a documented routing-only host consumer; no leaf imports a sibling feature. No runtime or qualification claim.

### S09D3 — Maintenance integration reconciliation
Canonical page delegates to exact OwnerComplaintsTicketsMain, retaining selected view, sample key and previous Log/Oversight dispatch. The separate owner_maintenance/management route-only host consumes existing Log hook/table and total count; old maintenance root redirects there. The old maintenance sample URL redirects to canonical preventive sample. All original complaint view implementations remain unchanged. The management host is documented route composition, not a sibling business dependency within this leaf.


### S11E1 — Food feedback source ownership
Oversight already recognizes category `food`; original static Recent Food Complaints panel and Food Complaints KPI (2) now belong to complaints_tickets as distinct read-only sample presentation. Exact two original complaint texts, names, room labels and date labels remain; no IDs, status, filtering, merge with spg_complaints, CRUD or backend contract inferred. Existing ticket samples, Oversight and Maintenance Log unchanged. The mixed Food route composition host mounts these two exports at original positions, beside the independently owned attendance opt-out panel. No sibling leaf dependency within complaints_tickets.


### S11E3 — Canonical Food overview integration
The static Food Feedback panel and KPI are mounted by the canonical /frontend_owner/owner_food/overview route-only composition host; legacy mixed path redirects there. Feedback and opt-out panels remain side by side. Existing ticket/Oversight/Log views and complaint storage unchanged. No new business dependencies inside complaints_tickets.

### RBG-S22J — Shared operational complaint query separation
At baseline `c66fe77bd7d84db5d559ef525c76d50491b21c11`, the only OwnerOperations business operation is the legacy `managerOperationsApi.listComplaints(propertyId)` property filter; no underlying service files or mixed write operations exist in that source. Its filter now belongs to `complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsFilterStoredByProperty.ts`. The public service retains its storage access, existing export name and input/return contract. Separate Manager operations, Oversight, Log, Dashboard reads, S21D complaint seed and other domains remain unchanged. Source-only, no release qualification.
