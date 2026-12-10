# Owner Reports Business Intelligence — Feature Map

Status: STRUCTURAL_MIGRATION_COMPLETE — RBG-S14B1–S14B2 (BI leaf source scope). Baseline d896b7dd757cf5f4901e3640b54efb9f20e91c4d.

- Original five tabs and overview default, four hero KPIs, loading spinner, property summary, expense/revenue charts, student overview and top five debtors, operations, BI forecasts/growth recommendations retained.
- Hook retains getSession read, OwnerPropertyContext dependency, seven spg_* storage collections, selectedPropertyId-only effect, all/property filtering and !isDeleted semantics. All context properties still appear in property summaries even when a property is selected. Student debtor lookup reads spg_users per rendered row. Local types describe consumed shapes only; no storage validation or contract.
- Aggregate metrics and ApexCharts options/series moved without changing status case, denominator fallback, rounding, synthetic monthly multipliers, category ordering, dark styling or no-data fallback. BI forecasts remain heuristics, not a new prediction model.
- Export is JSON, not CSV (corrects previous documentation); original payload keys, ISO date, filename, Blob type and browser click retained. Dedicated local export utility owns original download.
- Existing OwnerReports.ts reportsApi.getOwnerReport is not imported by BI; its lowercase status conventions and owner-scoped storage aggregation differ. Targeted branch inspection of Dashboard/Finance/Accounting confirms their own sources; default-branch search gave no matches and cannot prove target-branch absence. Service remains untouched pending consumer closure. Analytics sample and Accounting/Finance unchanged.
- Canonical page and legacy OwnerReportsMain adapter now import the prefixed component; adapter retained. Canonical URL config and prefixed host stub naming complete. Source-only, no runtime/build/backend/security/CI or full qualification.

## S14B2 — Leaf closure
Tab configuration is feature-local; the BI dashboard, forecasts and growth panel are separately owned. Existing chart and data/metric utilities unchanged. JSON export utility retains original property order, date reads, MIME type, filename and click; no CSV option or actual predictive model added. Canonical BI URL config holds the unchanged route and empty API map; domain root/layout imports updated. Legacy adapter remains until consumer closure. Existing error retry behavior unchanged; added nonvisual test IDs. Targeted source inspection only, no runtime/build/backend/security/CI or full rulebook qualification.
