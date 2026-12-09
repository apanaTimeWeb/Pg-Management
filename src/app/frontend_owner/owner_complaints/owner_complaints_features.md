# Owner Complaints — Domain Map

**Migration status:** S08C follow-up — owner-role legacy export removed; remaining folder normalization in progress.
Baseline: 26c62ced87351f859aebcb60f151fdb95aea6d13.

## Ownership
One canonical capability: `complaints_tickets/`. Complaint sample, assignments, history and existing browser-store Oversight are four views of the same ticket lifecycle, not four submodules. All business implementation belongs to the leaf. Maintenance remains a separate domain; its route and code are unchanged.

## Route map
| Entry | Destination/view |
|---|---|
| /frontend_owner/owner_complaints | redirect to canonical ?view=oversight (original root behavior) |
| /frontend_owner/owner_complaints/complaints_tickets | sample complaints default |
| canonical ?view=complaints | sample complaints |
| canonical ?view=assignments | sample assignments |
| canonical ?view=history | sample history |
| canonical ?view=oversight | existing Oversight |
| /frontend_owner/complaints_maintenance/complaints | redirect to canonical ?view=complaints |
| /frontend_owner/complaints_maintenance/assignments | redirect to canonical ?view=assignments |
| /frontend_owner/complaints_maintenance/history | redirect to canonical ?view=history |
| /frontend_owner/complaints_maintenance/maintenance | unchanged |

Legacy redirects force the original view and retain unrelated query parameters, including repeated values. Domain layout contains four existing view links. OwnerLayout imports the typed URL config, updates only three complaint sidebar links and scopes query-aware highlighting to the Complaints & Maint. group; Maintenance link stays unchanged. Dashboard quick action and its URL config now use the canonical complaint destination. No other navigation behavior intentionally changed.

## Historical checkpoints
- S08A: sample consolidation, 18 paths, 14 added/4 modified, commit 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f.
- S08B: Oversight extraction, 18 paths, 8 added/10 modified, commit 26c62ced87351f859aebcb60f151fdb95aea6d13.
- S08C: domain shell, redirect-only entries, navigation URL consumers, both documentation trios, integration/structural checklist. 18 paths, 2 additions/16 modifications; no business component/hook/fixture changes in leaf.

## Closure
14 business source files (9 components, 2 hooks, 1 constants, 1 types, 1 fixture; excluding config and route/contract/docs), within 5–20 target. No nested business submodules. Root layout and page are pure shell/redirect. The two-line compatibility export was removed after reading all 400 owner source files outside the domain at pinned tree f4c1cf095c696de501f52342925cca1b209a21bd and inspecting the domain imports; no owner source consumer found. Other roles were not exhaustively scanned; cross-role business imports are forbidden. Known sidebar/dashboard URL references updated; other legacy callers remain supported by redirects. See leaf contracts/INTEGRATION_GUIDE.md. Existing host and local browser-store dependencies, styling exceptions, demo semantics and runtime qualification are outside this structural-only scope. No backend, security audit, CI or runtime verification.

### S08C follow-up
Leaf URL configuration now uses the exact rulebook root filename; routing helpers are separate in a prefixed utilities folder. Existing route mappings and leaf business implementation unchanged. Legacy export and remaining folder naming still require structural closure.

### S08C naming/legacy follow-up
Six Oversight components relocated into `complaints_tickets/owner_complaints_tickets_components/` with import-only rewrites. Old domain-level facade removed; three legacy URL redirects retained. Sample folder normalization follows in another independently bounded commit.

### S08C follow-up — Sample and shared support folder normalization
Three sample components, both hooks and the sample fixture relocated to `owner_complaints_tickets_components/`, `owner_complaints_tickets_hooks/` and `owner_complaints_tickets_mocks/fixtures/`. Imports updated only; original markup, logic and data unchanged. No unprefixed components/hooks/mocks directories remain. Type, constants and contract naming are the remaining structural normalization.

### S08C follow-up — Constants and types naming
Moved the unchanged constants and types blobs to `owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants.ts` and `owner_complaints_tickets_types/OwnerComplaintsTicketsTypes.ts`. Updated nine direct leaf consumers with import-only changes. No business semantics changed. Contract folder/documentation final reconciliation remains.
