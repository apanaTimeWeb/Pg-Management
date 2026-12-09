# Owner Complaints — S08C integration and structural closure checklist

Baseline: 26c62ced87351f859aebcb60f151fdb95aea6d13. Scope exclusively module/submodule architecture. Retain the existing owner parent shell and property/session provider. No runtime, backend, security audit, CI or standalone verification.

## Routes and integration
Use owner_complaints_tickets_url_config.ts. Canonical leaf defaults to sample complaints; explicit assignments/history/oversight views. Unknown and repeated view inputs fall back to complaints. Root redirects to oversight. Three existing complaints_maintenance sample entries redirect to corresponding fixed views and preserve all other query parameters. Maintenance route unchanged. Canonical links in sidebar and Dashboard consume the typed contract. Domain tabs are present. Sidebar query-aware matching only within Complaint group; existing other group logic unchanged. Original leaf components, hooks, fixture, constants and record types are byte-for-byte unchanged from S08B.

## Source structural checklist
| Gate | Evidence/status |
|---|---|
| Canonical ownership | PASS_SOURCE: one complaints_tickets leaf, all business code under it |
| Domain shell | PASS_SOURCE: layout links only, root redirect only |
| Root quarantine | PASS_SOURCE: old domain-level compatibility export removed |
| Standard categories/prefixes | PASS_SOURCE: components, hooks, constants, types, mocks/fixtures, config, contracts; 14 business source files |
| Lifecycle qualification | PASS_SOURCE: four views, same ticket lifecycle; sample and stored behavior separate |
| Route preservation | PASS_SOURCE: root and three old URLs route-only; fixed original view and unrelated query values preserved in source |
| Known navigation references | PASS_SOURCE: sidebar plus dashboard quick action and dashboard config use canonical URL contracts |
| Legacy reference closure | PASS_OWNER_SOURCE: 400 external owner source files read at pinned tree f4c1cf095c696de501f52342925cca1b209a21bd plus domain imports inspected; no facade consumer found; redirect URLs retained. Other roles not exhaustively scanned. |
| Documentation | PASS_SOURCE: domain and leaf trio updated; integration/checklist in contracts |
| Dependency boundaries | PARTIAL: existing host session/property/chart and browser-store dependencies retained |
| Standalone/runtime/backend/release | OUT_OF_SCOPE; no qualification claimed |

No invented endpoint, no fake MSW, no artificial module splitting. Rulebook installed Next guide requirement remains unverified (no installed dependency inspection in this structural-only scope); reuse existing Next route/Link/Suspense/searchParams patterns. Do not delete unverified consumers. Maintain sample-only behavior and Oversight data/status logic. File ceiling 18 unique paths (2 additions, 16 modifications), exact candidate Git tree compared before commit. Historical S08A and S08B each 18 paths. Historical S08C retained the facade; the follow-up removed it after owner-role source inspection. Folder naming normalization continues; no full rulebook qualification claimed. Next planned domain: owner_maintenance.

### URL naming follow-up
Root URL config contains route constants only; route selection/redirect helpers are separate in `owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities.ts`. Existing URL and query semantics unchanged. Previous 18-path record is historical; the follow-up is independently bounded.

### Oversight naming follow-up
Six Oversight components moved into the role/module-prefixed components folder. Import-only rewrites and facade deletion. Remaining sample and support folder renames will follow in bounded commits.

### S08C follow-up — Sample and shared support folder normalization
Three sample components, both hooks and the sample fixture relocated to `owner_complaints_tickets_components/`, `owner_complaints_tickets_hooks/` and `owner_complaints_tickets_mocks/fixtures/`. Imports updated only; original markup, logic and data unchanged. No unprefixed components/hooks/mocks directories remain. Type, constants and contract naming are the remaining structural normalization.

### S08C follow-up — Constants and types naming
Moved the unchanged constants and types blobs to `owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants.ts` and `owner_complaints_tickets_types/OwnerComplaintsTicketsTypes.ts`. Updated nine direct leaf consumers with import-only changes. No business semantics changed. Contract folder/documentation final reconciliation remains.
