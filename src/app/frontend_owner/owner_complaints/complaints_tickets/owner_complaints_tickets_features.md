---
feature: owner_complaints_tickets
owner_role: owner
module_version: 1
baseline_commit: 4056a1629e336f573384bc1c1b9536ff139b9f42
documentation_status: bounded_structural_migration
---
# Owner Complaints Tickets — S08A Feature Map

## 1. Identity & scope
One leaf for complaint ticket lifecycle. This checkpoint migrates the three sample views. Existing Complaint Oversight is a distinct implementation for the same lifecycle, retained at its original root route until the next bounded group.

## 2. Routes
Canonical /frontend_owner/owner_complaints/complaints_tickets, view=complaints (default), assignments, history. Invalid/array view falls back to complaints. Existing complaints_maintenance/complaints, assignments and history route-only wrappers mount the exact same leaf with fixed view. Existing sidebar destinations unchanged to preserve route highlighting.

## 3. Functional map
| View | Original behavior retained |
|---|---|
| Complaints | Three initial records, title/ID search, Raise Ticket opens modal, Submit inserts predefined sample complaint |
| Assignments | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
| History | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
Modal fields were previously unbound; do not claim actual user-input persistence or assignment/history filtering.

## 4. Component tree
Page or compatibility route -> OwnerComplaintsTicketsSampleMain -> SampleTable + conditional SampleModal. Main owns view selection presentation. Hook owns transient state.

## 5. Data model
OwnerComplaintsTicketsSampleRow: id, title, category, room, reportedBy, date, status, priority (all strings). Existing sample fields preserved, no inferred server DTO.

## 6. External dependencies
React useState and Next route rendering, lucide-react icons, global theme classes. No business host imports in the migrated sample implementation. Existing owner parent shell/guard remains authoritative for demo access.

## 7. URL/API configuration
config/owner_complaints_tickets.url_config.ts exports canonical route constants and empty API map. Existing compatibility wrappers retain their original URLs; sidebar rewiring deferred. No verified HTTP contract.

## 8. Queries
No network or browser storage. Search is local case-insensitive match on title or ticket ID, as before.

## 9. Mutations
Complaints only: original predefined sample insertion and modal close; no persistence. Other controls remain no-ops. Existing Oversight status updates untouched outside scope.

## 10. State
useOwnerComplaintsTicketsSample owns tickets, searchTerm, isModalOpen. Canonical route keys Main by selected view to reset state between views, matching independent old pages.

## 11. Permissions
Existing owner parent layout remains in place; no new role grants, route aliases outside it, or server authorization claim.

## 12. Form behavior
Original uncontrolled Issue Title, Category and Room retained; Submit inserts predefined data, not entered values. Form modernization not part of structural relocation.

## 13. Error and loading
Synchronous fixture data; existing sample views had no async fetch state. No new async contract or artificial server errors.

## 14. Empty state
Original five-column No tickets found row retained; colSpan numeric. Stable ticket ID keys replace array index.

## 15. Theme
Observed literal and semantic classes documented in theme contract. No styling redesign.

## 16. Accessibility
Existing controls and behavior retained; actual keyboard/focus, labels and contrast not certified. No claim of full compliance.

## 17. Fixtures
mocks/fixtures/OwnerComplaintsTicketsSamples.ts contains the exact three existing rows; factory returns fresh objects. These are local demo rows, not MSW/server records.

## 18. Validation and constraints
No new validation or server schema introduced. Existing sample submit behavior retained. No real complaint operations.

## 19. Verification
Source-only extraction: compared all three original fixture literals and table markup for equality; extracted identical common markup with numeric colSpan and stable key. Check candidate source paths/imports and full Git tree delta before commit. No runtime tests or build requested.

## 20. Standalone harness
Not implemented in this structural checkpoint. No fake MSW endpoints. Runtime and standalone qualification outside current scope.

## 21. Host integration
Keep owner parent layout, theme and existing route entries. Mount canonical page or compatibility wrapper. No shared business dependencies for sample leaf. Existing Oversight still needs relocation.

## 22. Deliverables and version history
S08A: 18 physical paths (14 added, 4 modified); includes canonical source, 3 compatibility wrappers, domain/leaf doc trio and explicit sample host contract. S08B pending: Oversight source segregation and domain root closure. No claim of full rulebook compliance, runtime or release approval.
