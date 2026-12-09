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
