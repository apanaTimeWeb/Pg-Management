# reports_analytics — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_reports/reports_analytics`.
- Source: `reports/page.tsx` at `5a64b49236ec97f2a83e36fd9d1061f28cb9da13`.
- Preserved feature inventory: Occupancy, financial, student, mess, attendance, complaints and inventory report tabs; export controls; all existing static report presentations.
- Open findings: Existing placeholder tabs and export behavior remain incomplete; data and styles are legacy mocks.
- Required: verify API and permission contracts, complete functional closure, local schemas/MSW/harness, tests, theme contract, and canonical 22-section documentation.
- Runtime/build: NOT_VERIFIED.

This is a structural checkpoint, not an approved final feature specification.
