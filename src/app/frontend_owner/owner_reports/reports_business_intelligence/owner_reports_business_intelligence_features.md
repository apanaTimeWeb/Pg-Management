# reports_business_intelligence — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_reports/reports_business_intelligence`.
- Source: `owner_reports/owner_reports_components/OwnerReportsMain.tsx` at `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`.
- Preserved feature inventory: Property-scoped overview, financial, students, operations, BI, chart options and existing CSV export.
- Open findings: 448-line component violates ceiling; browser storage, any types and host context/session imports remain open. Backend contract and branch-wide consumer closure not verified.
- Required: verify API and permission contracts, complete functional closure, local schemas/MSW/harness, tests, theme contract, and canonical 22-section documentation.
- Runtime/build: NOT_VERIFIED.

This is a structural checkpoint, not an approved final feature specification.
