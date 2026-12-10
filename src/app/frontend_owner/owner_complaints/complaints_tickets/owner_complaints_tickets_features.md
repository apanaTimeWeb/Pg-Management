---
feature: owner_complaints_tickets
owner_role: owner
module_version: 1
baseline_commit: 4056a1629e336f573384bc1c1b9536ff139b9f42
documentation_status: structural_migration_complete_owner_scope
---
# Owner Complaints Tickets — S08C Final Feature Map

## 1. Identity & scope
One leaf for complaint ticket lifecycle. S08A migrated three sample views. S08B relocates the distinct existing Complaint Oversight implementation into the same lifecycle. Its original root route now redirects to the canonical Oversight view.

## 2. Routes
Canonical /frontend_owner/owner_complaints/complaints_tickets, view=complaints (default), assignments, history, oversight, log. Invalid/array view falls back to complaints. Existing complaints_maintenance/complaints, assignments and history redirect to the leaf with their fixed view and retain unrelated query values. Domain root redirects to oversight; domain layout exposes all five views. Sidebar three complaint links and Dashboard complaint action consume canonical URL contracts. Maintenance navigation was subsequently normalized in S09D2 (see final integration note).

## 3. Functional map
| View | Original behavior retained |
|---|---|
| Complaints | Three initial records, title/ID search, Raise Ticket opens modal, Submit inserts predefined sample complaint |
| Assignments | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
| History | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
| Oversight | Existing browser-stored complaints, property/status/priority filters, refresh, KPI cards, bar/donut charts, details and Start/Resolve actions |
| Log | Existing read-only maintenance complaint log, property filter, total count and five columns |
Modal fields were previously unbound; do not claim actual user-input persistence or assignment/history filtering.

## 4. Component tree
Canonical Page (legacy route redirects here) -> OwnerComplaintsTicketsMain -> OwnerComplaintsTicketsSampleMain -> SampleTable + conditional SampleModal. Main owns view selection presentation. Hook owns transient state. Oversight page -> OwnerComplaintsTicketsOversightMain -> Statistics, Charts, Filters, Table and conditional DetailModal; useOwnerComplaintsTicketsOversight owns data/state orchestration.

## 5. Data model
OwnerComplaintsTicketsSampleRow: id, title, category, room, reportedBy, date, status, priority (all strings). Existing sample fields preserved. OversightRecord, OversightStudent, Metrics, Category and NextStatus are local shapes of fields already consumed by existing code, not server DTOs.

## 6. External dependencies
React useState and Next route rendering, lucide-react icons, global theme classes. No business host imports in sample implementation. Oversight hook retains OwnerPropertyContext and OwnerSession; Charts uses existing next/dynamic, react-apexcharts and apexcharts. Host contracts document these dependencies. Existing owner parent shell/guard remains authoritative for demo access.

## 7. URL/API configuration
owner_complaints_tickets_url_config.ts exports canonical route constants and empty API map. Legacy entries remain addressable as redirects. owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities.ts owns route selection and redirect helpers. resolveOwnerComplaintsTicketsView centralizes the fallback; ownerComplaintsTicketsRedirect preserves non-view queries, fixes view. Sidebar and Dashboard use the canonical URL contract. No verified HTTP contract.

## 8. Queries
Sample search remains local title/ID match without network/storage. Oversight retains reads of spg_complaints and spg_users, excludes deleted complaints, filters selected property exactly as before, reloads on property change and Refresh. No new HTTP.

## 9. Mutations
Complaints only: original predefined sample insertion and modal close; no persistence. Other controls remain no-ops. Oversight status updates relocated unchanged: map existing complaint by id, assign status and updatedAt, write spg_complaints, reload, refresh selected modal status. No new mutation or authorization logic.

## 10. State
useOwnerComplaintsTicketsSample owns tickets, searchTerm, isModalOpen. Canonical route keys Main by selected view to reset state between views, matching independent old pages. Oversight hook retains existing complaints/users, filters, loading and selected complaint state. KPI and category calculations unchanged.

## 11. Permissions
Existing owner parent layout remains in place; no new role grants, route aliases outside it, or server authorization claim.

## 12. Form behavior
Original uncontrolled Issue Title, Category and Room retained; Submit inserts predefined data, not entered values. Form modernization not part of structural relocation.

## 13. Error and loading
Synchronous sample fixture data. Oversight retains existing loading spinner and chart/table empty messages. No new async/error contract.

## 14. Empty state
Original five-column No tickets found row retained; colSpan numeric. Stable ticket ID keys replace array index. Oversight retains original seven-column empty row and both chart empty messages.

## 15. Theme
Observed literal and semantic classes documented in theme contract. No styling redesign.

## 16. Accessibility
Existing controls and behavior retained; actual keyboard/focus, labels and contrast not certified. No claim of full compliance.

## 17. Fixtures
owner_complaints_tickets_mocks/fixtures/OwnerComplaintsTicketsSamples.ts contains the exact three existing rows; factory returns fresh objects. These are local demo rows, not MSW/server records.

## 18. Validation and constraints
No new validation or server schema introduced. Existing sample submit behavior retained. No real complaint operations.

## 19. Verification
Source-only extraction: compared all three original fixture literals and table markup for equality; extracted identical common markup with numeric colSpan and stable key. Candidate source paths/imports and Git tree deltas checked for bounded naming commits. Final structural evidence below. No runtime tests or build requested.

## 20. Standalone harness
Not implemented in this structural checkpoint. No fake MSW endpoints. Runtime and standalone qualification outside current scope.

## 21. Host integration
Keep owner parent layout, theme and existing route entries. Mount canonical page or legacy redirect. No shared business dependencies for sample views. Oversight requires existing host property context, session helper, browser-store data, chart dependencies and theme. Keep legacy redirects. Old compatibility export was removed after pinned owner-role source reference inspection; other roles not exhaustively scanned.

## 22. Directory ownership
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

## 23. Existing user flows
1. Sample Complaints: open canonical complaints view; search title or ID; open Raise Ticket; submit the existing predefined row; modal closes. No input persistence.
2. Assignments/History: choose the corresponding route; search the same fixture rows. Existing no-op controls remain no-ops.
3. Oversight: choose Oversight; load existing browser records for selected property; select status/priority filters or refresh; inspect the existing KPIs and charts; open a row detail; Start/Resolve updates the existing local record and refreshes selected detail. No new server call.
4. Navigation: root defaults to Oversight; leaf defaults to Complaints; legacy entries select their fixed view and retain unrelated query values.

## 24. Final verification and scope
All 14 original business source files from 6a5095f55ebe0db5e20113b40bf083a6baa53521 were compared to their renamed counterparts at fd6e39b10033ba654d45f6b3eeab9329bbd85621: four identical blob hashes and ten exact text matches after substituting only the known import paths. No sample/Oversight business behavior was modified by the naming follow-ups. At the historical S08 checkpoint the maintenance route remained unchanged; S09D2 subsequently redirects it to canonical preventive sample. At pinned tree f4c1cf095c696de501f52342925cca1b209a21bd, all 400 TS/JS-family source files outside the complaint domain under frontend_owner were read; only existing route/config consumers were found, no legacy facade or old business-folder consumer. Domain imports inspected separately. Other roles/repository-wide references were not exhaustively scanned; cross-role business imports are prohibited. Legacy component facade removed; three legacy route-only redirects deliberately retained to preserve public URLs.

Structural migration is complete for the Owner Complaints domain and canonical leaf within the requested scope. This is not full rulebook, runtime, standalone, API, security, accessibility, theme, CI or release qualification. Existing browser-store/session/property/chart dependencies, sample no-op controls, literal palette and local persistence behavior remain intentional legacy constraints; no new backend or mock contract was invented. Installed Next.js guide inspection was unavailable; existing framework patterns were preserved. Owner Maintenance was subsequently migrated in S09D.

## 25. Historical checkpoints
- S08A: sample consolidation — 18 physical paths — 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f.
- S08B: Oversight relocation — 18 physical paths — 26c62ced87351f859aebcb60f151fdb95aea6d13.
- S08C: shell, redirects, navigation and documentation — 18 physical paths — 6a5095f55ebe0db5e20113b40bf083a6baa53521.
- S08C follow-up 1: root URL configuration and route utilities — 15 physical paths — 8cb4cfd89fe138ac04d238a9e9f511d43d2f89bd.
- S08C follow-up 2: Oversight folder and legacy export removal — 17 physical paths — bf9599a4efe49ac5af29a806d39d31b92e7d8e18.
- S08C follow-up 3: sample components, hooks, fixture folders — 17 physical paths — 043dacc920499fcc38c602d3c5d5d09183986b34.
- S08C follow-up 4: constants and types naming — 16 physical paths — 8b61ceaab6895b24f794965182ae7e27b56dd521.
- S08C final follow-up: prefixed contract folder and domain/leaf documentation reconciliation — 10 physical paths. Every follow-up is a separate bounded commit; cumulative migration is not a single 18-path batch.

### S09D1 — Existing Maintenance Complaint Log ownership
The read-only Complaint Log formerly embedded in OwnerMaintenanceMain is now owned by complaints_tickets. Canonical ?view=log mounts LogMain -> LogTable; the mixed Maintenance composition consumes the same hook/table and total count. Existing spg_complaints read, exact property match, deleted exclusion, row rendering, priority/status formatting, date and empty state remain distinct from Oversight. Log is read-only, no new API or mutation. Existing sample and Oversight behavior unchanged. The separate Management route group is a documented routing-only host consumer; no leaf imports a sibling feature. No runtime or qualification claim.

### S09D3 — Maintenance integration reconciliation
Canonical page delegates to exact OwnerComplaintsTicketsMain, retaining selected view, sample key and previous Log/Oversight dispatch. The separate owner_maintenance/management route-only host consumes existing Log hook/table and total count; old maintenance root redirects there. The old maintenance sample URL redirects to canonical preventive sample. All original complaint view implementations remain unchanged. The management host is documented route composition, not a sibling business dependency within this leaf.


### S11E1 — Food feedback source ownership
Oversight already recognizes category `food`; original static Recent Food Complaints panel and Food Complaints KPI (2) now belong to complaints_tickets as distinct read-only sample presentation. Exact two original complaint texts, names, room labels and date labels remain; no IDs, status, filtering, merge with spg_complaints, CRUD or backend contract inferred. Existing ticket samples, Oversight and Maintenance Log unchanged. The mixed Food route composition host mounts these two exports at original positions, beside the independently owned attendance opt-out panel. No sibling leaf dependency within complaints_tickets.


### S11E3 — Canonical Food overview integration
The static Food Feedback panel and KPI are mounted by the canonical /frontend_owner/owner_food/overview route-only composition host; legacy mixed path redirects there. Feedback and opt-out panels remain side by side. Existing ticket/Oversight/Log views and complaint storage unchanged. No new business dependencies inside complaints_tickets.

## RBG-S21D — Legacy shared operational demo seed
`owner_complaints_tickets_mocks/fixtures/OwnerComplaintsTicketsSeedFixtures.ts` contains the original `spg_complaints` browser demo seed records as a fresh factory `createOwnerComplaintsTicketsSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original collection position and retains the existing storage write. Original IDs, record expressions, property relationships, and date calculations are unchanged. This is distinct from existing feature-local UI samples, API/MSW contracts and live data; no new UI wiring, status translation, storage or business behavior. Source-only; no runtime qualification.

### RBG-S22J — Legacy operational complaint query
`owner_complaints_tickets_utilities/OwnerComplaintsTicketsFilterStoredByProperty.ts` owns the exact property equality filter formerly inline in `owner_lib/owner_api/OwnerOperations.ts`. This is the only business operation in the Owner service; the service retains `managerOperationsApi.listComplaints(propertyId: string)`, `db.getAll<any>(STORAGE_KEYS.COMPLAINTS)` and the original loose array return. No owner/session predicate, deleted exclusion, status filter, sorting, calculations, record creation, storage/audit mutation or additional lifecycle exists in that operation. Preserve the absence of these predicates and operations. Oversight/Log and Manager-role `managerOperations.ts` have distinct query/lifecycle behavior, so they remain unchanged; do not merge the contracts. Dashboard collection reads and S21D seed/write remain untouched. No direct consumer established in the inspected target-branch sources; exhaustive consumer closure not established, so the public service path is retained. Exact inverse reconstruction against `c66fe77bd7d84db5d559ef525c76d50491b21c11`; source-only, no runtime, backend, security audit or CI verification.
