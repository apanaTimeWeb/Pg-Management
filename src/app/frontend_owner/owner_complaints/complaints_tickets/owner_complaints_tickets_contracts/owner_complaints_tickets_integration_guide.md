# Owner Complaints Tickets — Final structural integration guide

**Status:** STRUCTURAL_MIGRATION_COMPLETE (Owner domain scope).

## Integration
Retain the existing frontend_owner parent shell, property context, session helper, theme, and chart packages. The canonical leaf page selects complaints (default), assignments, history, oversight, or log. Invalid/repeated view falls back to complaints. Domain root redirects to oversight. Three legacy sample URLs redirect to their fixed views and preserve unrelated/repeated query values. Maintenance navigation was subsequently normalized in S09D2 (see final integration note). Sidebar query matching and Dashboard complaint links use the canonical route contract. No verified complaint HTTP endpoint; API map is empty. Existing sample behavior and browser-store Oversight are distinct and unchanged.

## Artifact inventory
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

## Source structural checklist
| Gate | Evidence/status |
|---|---|
| Canonical business ownership | PASS_SOURCE: one leaf, no duplicate business implementation |
| Pure domain root | PASS_SOURCE: route-only page, layout, documentation trio, single leaf |
| Root quarantine and no facade | PASS_SOURCE: old owner_complaints_components export and folder removed |
| Naming and folder placement | PASS_SOURCE: prefixed folders, PascalCase business filenames, exact root URL config; standard fixtures subfolder |
| Route and navigation preservation | PASS_SOURCE: canonical views, domain default, legacy fixed redirects, existing navigation destinations |
| Source reference closure | PASS_OWNER_SOURCE: 400 external Owner source files plus domain imports; no legacy facade consumer; other roles not exhaustively scanned |
| Business source preservation | PASS_SOURCE: 14/14 original business files identical after import-path normalization |
| Documentation | PASS_SOURCE: domain/leaf trio and prefixed contract artifacts reconciled |
| Dependency boundaries | LEGACY_CONSTRAINT: existing property/session/browser-store/chart host dependencies retained |
| Runtime/backend/security/CI/release | OUT_OF_SCOPE |

## Reference evidence
All 14 original business source files from 6a5095f55ebe0db5e20113b40bf083a6baa53521 were compared to their renamed counterparts at fd6e39b10033ba654d45f6b3eeab9329bbd85621: four identical blob hashes and ten exact text matches after substituting only the known import paths. No sample/Oversight business behavior was modified by the naming follow-ups. At the historical S08 checkpoint the maintenance route remained unchanged; S09D2 subsequently redirects it to canonical preventive sample. At pinned tree f4c1cf095c696de501f52342925cca1b209a21bd, all 400 TS/JS-family source files outside the complaint domain under frontend_owner were read; only existing route/config consumers were found, no legacy facade or old business-folder consumer. Domain imports inspected separately. Other roles/repository-wide references were not exhaustively scanned; cross-role business imports are prohibited. Legacy component facade removed; three legacy route-only redirects deliberately retained to preserve public URLs.

## Historical changed-path ledger
- S08A: sample consolidation — 18 physical paths — 9ce0b7664f73a88c1d5b689d761c1be048ef5f2f.
- S08B: Oversight relocation — 18 physical paths — 26c62ced87351f859aebcb60f151fdb95aea6d13.
- S08C: shell, redirects, navigation and documentation — 18 physical paths — 6a5095f55ebe0db5e20113b40bf083a6baa53521.
- S08C follow-up 1: root URL configuration and route utilities — 15 physical paths — 8cb4cfd89fe138ac04d238a9e9f511d43d2f89bd.
- S08C follow-up 2: Oversight folder and legacy export removal — 17 physical paths — bf9599a4efe49ac5af29a806d39d31b92e7d8e18.
- S08C follow-up 3: sample components, hooks, fixture folders — 17 physical paths — 043dacc920499fcc38c602d3c5d5d09183986b34.
- S08C follow-up 4: constants and types naming — 16 physical paths — 8b61ceaab6895b24f794965182ae7e27b56dd521.
- S08C final follow-up: prefixed contract folder and domain/leaf documentation reconciliation — 10 physical paths. Every follow-up is a separate bounded commit; cumulative migration is not a single 18-path batch.

## Remaining scope boundaries
Structural migration is complete for the Owner Complaints domain and canonical leaf within the requested scope. This is not full rulebook, runtime, standalone, API, security, accessibility, theme, CI or release qualification. Existing browser-store/session/property/chart dependencies, sample no-op controls, literal palette and local persistence behavior remain intentional legacy constraints; no new backend or mock contract was invented. Installed Next.js guide inspection was unavailable; existing framework patterns were preserved. Owner Maintenance was subsequently migrated in S09D.

### S09D1 — Existing Maintenance Complaint Log ownership
The read-only Complaint Log formerly embedded in OwnerMaintenanceMain is now owned by complaints_tickets. Canonical ?view=log mounts LogMain -> LogTable; the mixed Maintenance composition consumes the same hook/table and total count. Existing spg_complaints read, exact property match, deleted exclusion, row rendering, priority/status formatting, date and empty state remain distinct from Oversight. Log is read-only, no new API or mutation. Existing sample and Oversight behavior unchanged. The separate Management route group is a documented routing-only host consumer; no leaf imports a sibling feature. No runtime or qualification claim.

### S09D3 — Maintenance integration reconciliation
Canonical page delegates to exact OwnerComplaintsTicketsMain, retaining selected view, sample key and previous Log/Oversight dispatch. The separate owner_maintenance/management route-only host consumes existing Log hook/table and total count; old maintenance root redirects there. The old maintenance sample URL redirects to canonical preventive sample. All original complaint view implementations remain unchanged. The management host is documented route composition, not a sibling business dependency within this leaf.
