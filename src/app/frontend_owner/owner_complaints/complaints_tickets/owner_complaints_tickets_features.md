---
feature: owner_complaints_tickets
owner_role: owner
module_version: 1
baseline_commit: 4056a1629e336f573384bc1c1b9536ff139b9f42
documentation_status: bounded_structural_closure_folder_normalization_pending
---
# Owner Complaints Tickets — S08C Feature Map

## 1. Identity & scope
One leaf for complaint ticket lifecycle. S08A migrated three sample views. S08B relocates the distinct existing Complaint Oversight implementation into the same lifecycle. Its original root route now redirects to the canonical Oversight view.

## 2. Routes
Canonical /frontend_owner/owner_complaints/complaints_tickets, view=complaints (default), assignments, history, oversight. Invalid/array view falls back to complaints. Existing complaints_maintenance/complaints, assignments and history redirect to the leaf with their fixed view and retain unrelated query values. Domain root redirects to oversight; domain layout exposes all four views. Sidebar three complaint links and Dashboard complaint action consume canonical URL contracts. Maintenance remains unchanged.

## 3. Functional map
| View | Original behavior retained |
|---|---|
| Complaints | Three initial records, title/ID search, Raise Ticket opens modal, Submit inserts predefined sample complaint |
| Assignments | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
| History | Same initial records and search, original Raise Ticket/View/Edit controls have no handler |
| Oversight | Existing browser-stored complaints, property/status/priority filters, refresh, KPI cards, bar/donut charts, details and Start/Resolve actions |
Modal fields were previously unbound; do not claim actual user-input persistence or assignment/history filtering.

## 4. Component tree
Canonical Page (legacy route redirects here) -> OwnerComplaintsTicketsSampleMain -> SampleTable + conditional SampleModal. Main owns view selection presentation. Hook owns transient state. Oversight page -> OwnerComplaintsTicketsOversightMain -> Statistics, Charts, Filters, Table and conditional DetailModal; useOwnerComplaintsTicketsOversight owns data/state orchestration.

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
Source-only extraction: compared all three original fixture literals and table markup for equality; extracted identical common markup with numeric colSpan and stable key. Check candidate source paths/imports and full Git tree delta before commit. No runtime tests or build requested.

## 20. Standalone harness
Not implemented in this structural checkpoint. No fake MSW endpoints. Runtime and standalone qualification outside current scope.

## 21. Host integration
Keep owner parent layout, theme and existing route entries. Mount canonical page or legacy redirect. No shared business dependencies for sample views. Oversight requires existing host property context, session helper, browser-store data, chart dependencies and theme. Keep legacy redirects. Old compatibility export was removed after pinned owner-role source reference inspection; other roles not exhaustively scanned.

## 22. Deliverables and version history
S08A: 18 physical paths (14 added, 4 modified); includes canonical source, 3 compatibility wrappers, domain/leaf doc trio and explicit sample host contract. S08B relocates Oversight; S08C adds pure shell/redirect and known navigation reference migration. Legacy component export remains; complete reference closure is unverified. No claim of full rulebook compliance, runtime or release approval.

### S08B — Structural relocation record
Baseline 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f. Eight new business source files: six Oversight components (Main, Statistics, Charts, Filters, Table, DetailModal), hook, constants. Existing types extended. Original 325-line source reduced to compatibility export; Main is 43 lines. Existing root route points directly to Main; config adds oversight view, canonical default and sample routes unchanged. All five KPI values and category aggregation formulas retained (total/resolved/open/in-progress/resolution percentage and category counts); chart options and series preserved. Existing storage keys, session read including legacy migration side effect, property filter, user-name fallback, status update and selected detail behavior retained. Removed explicit any and suppression in relocated business source; ApexOptions imported from already declared apexcharts. Type annotations are source design only; package type compatibility and runtime not checked. No new endpoint, store, permission, navigation activation or dependency. Source inspection only: 11 source block comparisons passed (statistics, charts, chart options, filters, table, modal, hook reconstruction, header, loading, route selection and empty API map), 18 absolute imports resolved to candidate or existing paths; no runtime verification, backend, CI or security audit. 18 paths (8 additions, 10 modifications). Temporary facade remains because full reference closure unavailable. Domain shell and master docs reconciliation deferred S08C. Existing literal colors/opacity, native accessibility, local-store and isolation issues intentionally not repaired in this structural group.

### S08C — Structural closure record
Baseline 26c62ced87351f859aebcb60f151fdb95aea6d13. New domain layout with four links; root redirect preserves original Oversight default; canonical page still defaults to sample complaints (invalid/repeated view fallback). Three legacy sample pages are now redirect-only with fixed view and non-view query preservation. OwnerLayout complaint group consumes URL constants; query-aware matching is confined to that group in a Suspense boundary; no new sidebar item or change to Maintenance link. Dashboard URL config and quick action use canonical destination. Existing 14 business source files unchanged at exact baseline hashes. Both domain and leaf documentation trios reconciled. 18 physical paths (2 additions, 16 modifications). Temporary old component export retained because default-branch search cannot prove migration-branch reference closure. Pure business ownership complete; literal root quarantine/no-facade and full rulebook qualification remain partial. Source-only inspection, import/route/config and Git tree comparisons; no runtime verification, backend, security audit or CI changes. Integration guide contains structural checklist and explicit remaining exceptions.

### S08C follow-up — URL configuration normalization
Exact root-level `owner_complaints_tickets_url_config.ts` contains only route definitions and the empty API map. Route-only helpers and query types moved to `owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities.ts`; existing route behavior retained. Legacy export removed in subsequent owner-role source closure; folder naming in progress. No runtime verification.

### S08C follow-up — Oversight folder and legacy export
All six Oversight component files now reside in `owner_complaints_tickets_components/`. Only import paths changed. Owner-role scan: 400 external domain source files read at pinned tree f4c1cf095c696de501f52342925cca1b209a21bd, plus domain sources inspected; no legacy facade consumer found. Removed the facade; preserved legacy route-only redirects. Cross-role references not exhaustively scanned. Sample and other folders will be normalized separately.

### S08C follow-up — Sample and shared support folder normalization
Three sample components, both hooks and the sample fixture relocated to `owner_complaints_tickets_components/`, `owner_complaints_tickets_hooks/` and `owner_complaints_tickets_mocks/fixtures/`. Imports updated only; original markup, logic and data unchanged. No unprefixed components/hooks/mocks directories remain. Type, constants and contract naming are the remaining structural normalization.

### S08C follow-up — Constants and types naming
Moved the unchanged constants and types blobs to `owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants.ts` and `owner_complaints_tickets_types/OwnerComplaintsTicketsTypes.ts`. Updated nine direct leaf consumers with import-only changes. No business semantics changed. Contract folder/documentation final reconciliation remains.
