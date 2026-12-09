# Owner Complaints — Domain Map

**Migration status:** S08B — sample ticket views and existing Complaint Oversight structurally consolidated.
Baseline: 4056a1629e336f573384bc1c1b9536ff139b9f42.

## Ownership
One candidate autonomous capability: `complaints_tickets/`. Complaint listing, assignments and history currently share the identical sample ticket rows/table and are views of the same entity, not separate submodules. The existing data-backed Complaint Oversight also belongs to this lifecycle; its distinct charts, filtering, detail and status updates are relocated into complaints_tickets. Maintenance contracts/preventive tasks belong to the separate planned `owner_maintenance/` domain; no change here.

## Route map
| Existing route | Canonical ownership |
|---|---|
| /frontend_owner/complaints_maintenance/complaints | complaints_tickets sample complaints |
| /frontend_owner/complaints_maintenance/assignments | complaints_tickets sample assignments |
| /frontend_owner/complaints_maintenance/history | complaints_tickets sample history |
| /frontend_owner/owner_complaints | Relocated Complaint Oversight, original URL retained |
| /frontend_owner/owner_complaints/complaints_tickets | Canonical sample or oversight view query |

Three old URLs now use route-only compatibility entries, so sidebar links and selected states are unchanged. No redirects or sidebar change in S08A. All sample and Oversight business implementations are leaf-local. The old OwnerComplaintsMain file is only a temporary compatibility export for unverified imports; domain root quarantine remains pending. No new backend contract, state persistence, CI or runtime verification. See leaf documentation trio. Source-only structure comparison and Git path ledger; 18 physical paths, no source behavior certification. Historical S08A scope above. Subsequent S08C: domain shell, legacy reference closure, and final structural documentation reconciliation.

## S08B structural checkpoint
Baseline: 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f. Original 325-line Oversight component now has 43-line Main, Statistics, Charts, Filters, Table, DetailModal, dedicated hook, typed records and constants inside complaints_tickets. Existing root page directly mounts the canonical Main; canonical leaf supports ?view=oversight without changing the default sample view. Three existing sample routes and navigation remain unchanged. No new data source, status behavior, auth, API or CI changes. Browser-store semantics and existing host session/property dependencies retained; no tenant or runtime claims. Exact 18 physical paths (8 additions, 10 modifications); source-only comparisons and tree scope verification. Master forbidden/theme docs retain earlier S08A observations until S08C. No complete root-quarantine or full rulebook claim.
