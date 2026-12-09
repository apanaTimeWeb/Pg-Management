# Owner Leave / Outing — Domain Map

**Migration status:** PARTIAL — route/component relocation only

## Ownership

Leave / Outing. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `leave_outing`

## Candidate autonomous capabilities

- `leave_outing_requests`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Relocated screen: `leave_outing_requests/components/OwnerLeaveOutingRequestsMain.tsx`.
- Preserved inventory: Leave and outing request records, search, type filters, pending/approved KPIs, approve/reject actions, request modal and empty state.
- Open findings: Request creation inputs are not fully wired; approve/reject is local mock state. Approval and leave API contracts are not verified.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.
