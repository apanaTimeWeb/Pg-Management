# Owner Reports — Domain Map

**Status:** PARTIAL — structural relocation; verification pending.

## Existing sources
- `reports/page.tsx`
- `owner_reports/page.tsx`
- `owner_reports/owner_reports_components/OwnerReportsMain.tsx`

## Canonical sub-modules
- `reports_analytics/` — `/frontend_owner/owner_reports/reports_analytics`
- `reports_business_intelligence/` — `/frontend_owner/owner_reports/reports_business_intelligence`

## Migration notes
Distinct existing routes and report presentations are retained as separate autonomous candidates; old domain root continues to target the former BI view. Sidebar targets analytics. Existing financial report ownership review remains open. Legacy url_config.ts and compatibility component kept pending branch-wide import verification.

Source baseline: `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`. Full architecture and runtime closure NOT_VERIFIED.

## RBG-S14A1 — Analytics decomposition
Original sample Analytics split into local Main, header/export controls, tab selector, five populated report panels and placeholder, typed state hook and local constants. Original seven tabs, static KPI values, capacity bar, financial breakdown, export menu and inert controls retained. BI storage/JSON export, Accounting transaction reports, mixed Finance and reportsApi are independent and unchanged. Legacy redirect and canonical route preserved. S14A2 will complete URL config naming and visual section ownership. 18 physical paths (12 added, 5 modified, 1 deleted). Source-only; no runtime/backend/security/CI qualification.

## RBG-S14A2 — Analytics leaf closure
Canonical prefixed config/contracts paths, capacity chart and three-card financial breakdown separated. Existing Analytics sidebar and domain layout consume renamed leaf config, Dashboard action uses the existing canonical destination and Next redirect keeps identical public URL/target. BI remains domain root default; BI, Finance, Accounting and reportsApi sources untouched. 17 physical paths (4 added, 11 modified, 2 deleted). Targeted consumer inspection, not exhaustive branch-wide content scan. Full domain closure, BI migration and runtime/backend/security/CI/delivery qualification pending.
