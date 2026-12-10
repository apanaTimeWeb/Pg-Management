# Owner Reports Analytics — Feature Map

Status: STRUCTURAL_MIGRATION_COMPLETE — RBG-S14A1–S14A2 (Analytics leaf source scope). Source baseline fb33cfaffe919f9b85da341504dbd67fd0de0397.

- Original seven tabs in original order; occupancy default; attendance and inventory remain placeholders. Main composes header, tab selection and five populated panels plus placeholder. Hook retains export toggle state independently of tab selection. No property/date filters in this sample source.
- Constants retain all existing tab icons, colors and 23 KPI fixtures (6 occupancy, 4 financial, 5 student, 4 mess, 4 complaints). Original capacity bar percentages, financial detail figures and student placeholder preserved. No new metric formulas or service data.
- PDF, Excel and CSV controls remain without handlers; no download, endpoint or permissions invented. Existing real-time wording is legacy copy, not an actual data contract.
- BI is separately storage-backed with property filtering, charts and a JSON download (not CSV despite prior feature-map wording). Accounting Financial Reports retains transaction filtering, search totals and inert export; Finance retains its own stats and mutation workflows. Existing reportsApi.getOwnerReport aggregates storage data separately; no Analytics import or verified backend contract. Do not merge these sources.
- Existing canonical route and /frontend_owner/reports Next redirect unchanged. Sidebar stays on Analytics, domain root defaults to BI. Config and contracts now use canonical names; capacity chart and financial breakdown own original JSX. Source-only verification; runtime/build/backend/security/CI/MSW and full theme/delivery qualification not performed.

## S14A2 — Closure
Canonical owner_reports_analytics_url_config.ts owns existing page and legacy redirect; API map empty. Prefixed contracts retains original no-host-import stub. Dashboard action and Next redirect, sidebar and domain layout consume canonical config. Financial detail and capacity visual bar extracted without changing figures, labels, classes or percentages. No live source, new filter or export introduced. BI remains independent and has since been structurally migrated in S14B; full qualification not claimed.

## S14C — Domain navigation reconciliation
Domain navigation, sidebar and Dashboard now compose the same canonical Analytics URL through OWNER_REPORTS_ROUTES; legacy Analytics redirect remains. BI is the domain default and both leaves remain independent. No Analytics executable files changed. Existing placeholder tabs, inert export menu and all static figures remain unchanged. Legacy service/adapter consumer limitations recorded in the domain map.
