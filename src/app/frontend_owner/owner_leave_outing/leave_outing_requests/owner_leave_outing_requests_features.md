# leave_outing_requests — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_leave_outing/leave_outing_requests`.
- Legacy route: `/frontend_owner/leave_outing` (host redirect).
- Source: `src/app/frontend_owner/leave_outing/page.tsx` at `b5c8858275f55fe165d8ed24a4534b308efd47f5`.
- Component: `components/OwnerLeaveOutingRequestsMain.tsx`.
- Preserved feature inventory: Leave and outing request records, search, type filters, pending/approved KPIs, approve/reject actions, request modal and empty state.
- Current data: legacy mock records and local React state; no verified external endpoint.
- Open findings: Request creation inputs are not fully wired; approve/reject is local mock state. Approval and leave API contracts are not verified.
- Required follow-up: typed API contract, Zod schemas, RHF where applicable, TanStack Query/MSW fixtures and handlers, isolated harness, meaningful tests, semantic token fixes, and complete canonical 22-section documentation.
- Runtime test/build: NOT_VERIFIED.

This is an honest migration record, not a finished documentation or compliance artifact.
