# Owner Reports — Domain Map

**Status:** STRUCTURAL_MIGRATION_COMPLETE_WITH_COMPATIBILITY_RETAINED — S14A–S14C (Owner source scope).

## Existing sources
- `reports/page.tsx`
- `owner_reports/page.tsx`
- `owner_reports/owner_reports_components/OwnerReportsMain.tsx`

## Canonical sub-modules
- `reports_analytics/` — `/frontend_owner/owner_reports/reports_analytics`
- `reports_business_intelligence/` — `/frontend_owner/owner_reports/reports_business_intelligence`

## Migration notes
Distinct existing report leaves retain independent ownership. Pure domain root/layout/config compose navigation only; root defaults to BI and sidebar/Dashboard target Analytics. Accounting and Finance remain independent. Legacy URL export and component adapter are compatibility-only; independent shared storage service remains in place because exhaustive consumer absence is not verified.

Source baseline: `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`. Full architecture and runtime closure NOT_VERIFIED.

## RBG-S14A1 — Analytics decomposition
Original sample Analytics split into local Main, header/export controls, tab selector, five populated report panels and placeholder, typed state hook and local constants. Original seven tabs, static KPI values, capacity bar, financial breakdown, export menu and inert controls retained. BI storage/JSON export, Accounting transaction reports, mixed Finance and reportsApi are independent and unchanged. Legacy redirect and canonical route preserved. S14A2 will complete URL config naming and visual section ownership. 18 physical paths (12 added, 5 modified, 1 deleted). Source-only; no runtime/backend/security/CI qualification.

## RBG-S14A2 — Analytics leaf closure
Canonical prefixed config/contracts paths, capacity chart and three-card financial breakdown separated. Existing Analytics sidebar and domain layout consume renamed leaf config, Dashboard action uses the existing canonical destination and Next redirect keeps identical public URL/target. BI remains domain root default; BI, Finance, Accounting and reportsApi sources untouched. 17 physical paths (4 added, 11 modified, 2 deleted). Targeted consumer inspection, not exhaustive branch-wide content scan. Full domain closure, BI migration and runtime/backend/security/CI/delivery qualification pending.

## RBG-S14B1 — BI decomposition
Existing storage-backed BI separated into Main, header, KPIs, tabs, five view panels, chart loader, typed property-scoped hook, metrics and chart utilities. Exact seven effect storage keys, per-row users lookup, case-sensitive status predicates, aggregate calculations, chart options/series, heuristic forecasts and JSON export retained. Legacy adapter updated to canonical Main; Analytics, Finance and Accounting unchanged. 18 physical paths (14 added, 3 modified, 1 deleted). Source-only.

## RBG-S14B2 — BI leaf closure
Local JSON export utility, tab constants, forecast/growth components, prefixed contracts and canonical URL config. Domain layout and root continue to target original Analytics/BI destinations. Existing reportsApi.getOwnerReport is not imported by BI; inspected target-branch Dashboard/Finance/Accounting sources use separate data sources. Default-branch search yielded no results, so no branch-wide consumer closure is claimed and service stays unchanged. Legacy adapter remains for final domain closure. 18 physical paths (6 added, 10 modified, 2 deleted). No runtime/build/backend/security/CI or full qualification.

## RBG-S14C — Domain structural closure
Baseline: fad86764a412e9280e074c8d8825e589a58951a2. Pure domain route config/navigation constants, two original links and query-preserving BI default. Sidebar and Dashboard consume domain config; sidebar active for both leaves. Existing /frontend_owner/reports redirect unchanged in meaning; /owner/reports was registered in two URL exports but had no route/redirect in inspected tree/config, now explicitly redirects to BI based on existing domain default. Legacy URL export retains the original string through the new authoritative config. No changes to business leaf executable files, Accounting or Finance.

Consumer evidence: pinned tree path inventory plus target-branch inspection of 12 Dashboard, Finance, Accounting and report sources found no imports/usages of reportsApi/getOwnerReport, OwnerReportsMain, OWNER_REPORTS_URL or OWNER_URLS.REPORTS in those files. Dashboard uses dashboardApi; Finance uses financeApi; BI reads its own storage. Default-branch code search returned no matches for these symbols but main is not the target branch. Direct git clone/ls-remote unavailable due to DNS; exhaustive target-branch content scan not performed. OwnerReports.ts remains byte-identical under owner_lib/owner_api: its owner/property scope and lowercase occupied/paid predicates differ from BI. Retain compatibility component (wrapper only) and URL export until actual branch-wide consumer absence verified; no duplicate business code. Do not infer unused service or change its contract.

Ledger: 16 physical paths (2 added, 14 modified, 0 deleted). Domain and leaf structural documentation reconciled. Structural phase closed with explicitly retained compatibility boundaries, not a claim of complete legacy removal, five-gate qualification, theme qualification, API/MSW, runtime/build/backend/security/CI or delivery freeze.

## RBG-S22L — Legacy shared report calculation separation
At baseline `68aae3cb7dd1614b1972d8d48ac457589f06a3d0`, the existing OwnerReports service retains its public reportsApi.getOwnerReport entry, owner/property selection, all four storage reads/filters and final six-field return. Its three existing calculation blocks are now located in the canonical reports_business_intelligence leaf's prefixed utilities as distinctly named legacy-report calculations, based on that leaf's existing storage-backed analytical responsibility rather than Analytics' static samples. This is a bounded ownership decision, not an assertion of a shared UI aggregate or verified consumer linkage. Existing BI metrics, chart/export, Analytics, Dashboard S22A/S22K, Finance, Accounting and public paths remain unchanged. Source-only; no full qualification.
