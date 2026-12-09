# audit_logs — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_audit/audit_logs`.
- Legacy route: `/frontend_owner/activity_audit` (host redirect).
- Source: `src/app/frontend_owner/activity_audit/page.tsx` at `b5c8858275f55fe165d8ed24a4534b308efd47f5`.
- Component: `components/OwnerAuditLogsMain.tsx`.
- Preserved feature inventory: Audit activity records, search, module filter, desktop table, mobile activity cards, status and action icons, refresh/export and pagination controls, empty states.
- Current data: legacy mock records and local React state; no verified external endpoint.
- Open findings: Refresh, export and pagination controls lack functional closure; records are hardcoded mocks. Audit API, retention and permission contracts are not verified.
- Required follow-up: typed API contract, Zod schemas, RHF where applicable, TanStack Query/MSW fixtures and handlers, isolated harness, meaningful tests, semantic token fixes, and complete canonical 22-section documentation.
- Runtime test/build: NOT_VERIFIED.

This is an honest migration record, not a finished documentation or compliance artifact.
