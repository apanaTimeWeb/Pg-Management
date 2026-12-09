# Owner Visitors — Domain Map

**Migration status:** PARTIAL — route/component relocation only

## Ownership

Visitors. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `visitors`

## Candidate autonomous capabilities

- `visitors_register`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Relocated screen: `visitors_register/components/OwnerVisitorsRegisterMain.tsx`.
- Preserved inventory: Visitor directory, search, Inside/Pre-approved/Checked Out counts, mark entry/exit actions, visitor registration modal and empty state.
- Open findings: Registration fields are not fully wired; entry/exit and registration are local mock state. Visitor API and authorization contracts are not verified.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.
