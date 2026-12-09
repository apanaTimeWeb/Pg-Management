# visitors_register — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_visitors/visitors_register`.
- Legacy route: `/frontend_owner/visitors` (host redirect).
- Source: `src/app/frontend_owner/visitors/page.tsx` at `b5c8858275f55fe165d8ed24a4534b308efd47f5`.
- Component: `components/OwnerVisitorsRegisterMain.tsx`.
- Preserved feature inventory: Visitor directory, search, Inside/Pre-approved/Checked Out counts, mark entry/exit actions, visitor registration modal and empty state.
- Current data: legacy mock records and local React state; no verified external endpoint.
- Open findings: Registration fields are not fully wired; entry/exit and registration are local mock state. Visitor API and authorization contracts are not verified.
- Required follow-up: typed API contract, Zod schemas, RHF where applicable, TanStack Query/MSW fixtures and handlers, isolated harness, meaningful tests, semantic token fixes, and complete canonical 22-section documentation.
- Runtime test/build: NOT_VERIFIED.

This is an honest migration record, not a finished documentation or compliance artifact.
