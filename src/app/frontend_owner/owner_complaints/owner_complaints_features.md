# Owner Complaints — Domain Map

**Migration status:** S08A — sample ticket views structurally consolidated; existing Complaint Oversight relocation pending (S08B).
Baseline: 4056a1629e336f573384bc1c1b9536ff139b9f42.

## Ownership
One candidate autonomous capability: `complaints_tickets/`. Complaint listing, assignments and history currently share the identical sample ticket rows/table and are views of the same entity, not separate submodules. The existing data-backed Complaint Oversight also belongs to this lifecycle; retain its distinct charts, filtering, detail and status updates until S08B relocation. Maintenance contracts/preventive tasks belong to the separate planned `owner_maintenance/` domain; no change here.

## Route map
| Existing route | Canonical ownership |
|---|---|
| /frontend_owner/complaints_maintenance/complaints | complaints_tickets sample complaints |
| /frontend_owner/complaints_maintenance/assignments | complaints_tickets sample assignments |
| /frontend_owner/complaints_maintenance/history | complaints_tickets sample history |
| /frontend_owner/owner_complaints | Existing Complaint Oversight, unchanged pending relocation |
| /frontend_owner/owner_complaints/complaints_tickets | Canonical sample entry with view query |

Three old URLs now use route-only compatibility entries, so sidebar links and selected states are unchanged. No redirects or sidebar change in S08A. All sample business implementation is leaf-local; original Oversight remains temporarily in owner_complaints_components (root quarantine not yet satisfied). No new backend contract, state persistence, CI or runtime verification. See leaf documentation trio. Source-only structure comparison and Git path ledger; 18 physical paths, no source behavior certification. Subsequent S08B: relocate Oversight and reconcile root shell, canonical ownership and legacy route strategy.
