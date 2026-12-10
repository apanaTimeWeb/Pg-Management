# Owner Dashboard Overview — Forbidden imports and operations

Scope: `frontend_owner/owner_dashboard/dashboard_overview`, PF-005 partial repair. No production imports from `frontend_admin`, other role trees, mocks, test harnesses, fixtures or scenarios. No sibling leaf business imports, barrel files, hidden global business state, invented endpoint, mock transport fallback, client-asserted authorization or local business persistence. Test files may consume only leaf support, explicit isolated host adapters and test libraries; test origin is reserved `.invalid` and GET-only. No production bootstrap registration.

## Actual temporary host exceptions (PF-EX-001)
| Existing consumer | Direct dependency | Status |
|---|---|---|
| ExecutiveView | `@/app/frontend_owner/owner_components/OwnerPropertyContext` | Temporary role context |
| useOwnerDashboardOverviewData | same property context, `@/app/frontend_owner/owner_lib/owner_auth/OwnerSession`, `@/app/frontend_owner/owner_lib/owner_api/OwnerDashboard` | Temporary legacy synchronous source |
| StatCards | type-only `OwnerDashboardMetrics` from shared service | Temporary type edge |
| Original wrappers | canonical components | Temporary compatibility, no deletion |
| Property management Main | shared dashboard service | Known external consumer; service unchanged |

Approved temporary sequencing expires at verified PF-114 cutover review. Existing `getSession` and `seedIfNeeded` dependencies are security findings, not authorizations. Do not move shared service or change external consumers without verified atomic scope. No new protected route until trusted server authorization. No cleanup without explicit approval and complete reference/parity evidence. Do not add ambient aliases that shadow actual host implementations. New host contract inventory is module-scoped; standalone resolution is still open. Use absolute direct imports, no wildcard exports. Locale catalogs and validation remain staged until actual consumers can be edited. Existing hardcoded samples, chart colors, localization, typed production reads, scoped server cache, demo removal and host isolation are not waived. Final zero cross-module business import certification NOT_VERIFIED.

## RBG-S22A preservation boundary
The shared service now calls three leaf-owned internal calculation helpers; it retains its existing public interface, storage reads, property filter, occupancy and operational metrics, final assembly and all consumer imports. Do not relocate/delete the public service or public interface until exhaustive consumer closure; do not add a facade, alias, re-export, mock dependency, new storage read or alter calculation assumptions. Existing PF-EX-001 exceptions and unresolved qualification remain. New helpers must remain independent of storage and other business leaves.

## RBG-S22K preservation boundary
Keep original zero shape and fresh arrays; retain exact room/bed joins, case-sensitive occupancy status alternatives, rounding, non-resolved complaint count, staff-count dummy, unscoped wallet proxy, profit/yearly formulas and all S22A projections. Do not correct KPI definitions, omit unused payment reads, alter owner/property selection, move storage reads into helpers, change public service exports/imports or infer attendance, accounting or other domain contracts. No new facade, duplicate implementation or qualification claim.
