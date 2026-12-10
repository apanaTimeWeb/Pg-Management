# Owner Reports Analytics — Feature Map

Status: STRUCTURAL_RELOCATION_COMPLETE — RBG-S14A1; URL/config and visual section closure pending S14A2. Source baseline fb33cfaffe919f9b85da341504dbd67fd0de0397.

- Original seven tabs in original order; occupancy default; attendance and inventory remain placeholders. Main composes header, tab selection and five populated panels plus placeholder. Hook retains export toggle state independently of tab selection. No property/date filters in this sample source.
- Constants retain all existing tab icons, colors and 23 KPI fixtures (6 occupancy, 4 financial, 5 student, 4 mess, 4 complaints). Original capacity bar percentages, financial detail figures and student placeholder preserved. No new metric formulas or service data.
- PDF, Excel and CSV controls remain without handlers; no download, endpoint or permissions invented. Existing real-time wording is legacy copy, not an actual data contract.
- BI is separately storage-backed with property filtering, charts and a JSON download (not CSV despite prior feature-map wording). Accounting Financial Reports retains transaction filtering, search totals and inert export; Finance retains its own stats and mutation workflows. Existing reportsApi.getOwnerReport aggregates storage data separately; no Analytics import or verified backend contract. Do not merge these sources.
- Existing canonical route and /frontend_owner/reports Next redirect unchanged. Sidebar stays on Analytics, domain root defaults to BI. Config and contracts paths pending S14A2. Source-only verification; runtime/build/backend/security/CI/MSW and full theme/delivery qualification not performed.
