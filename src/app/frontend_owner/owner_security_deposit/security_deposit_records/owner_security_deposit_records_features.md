# security_deposit_records — Feature migration record

Status: PARTIAL / NOT_VERIFIED_IN_SCOPE

- Canonical route: `/frontend_owner/owner_security_deposit/security_deposit_records`.
- Legacy route: `/frontend_owner/security_deposit` (host redirect).
- Source: `src/app/frontend_owner/security_deposit/page.tsx` at `b5c8858275f55fe165d8ed24a4534b308efd47f5`.
- Component: `components/OwnerSecurityDepositRecordsMain.tsx`.
- Preserved feature inventory: Deposit totals, student/room search, All/Active/Pending Refund/Refunded views, refund action, deduction action UI, collection modal and empty state.
- Current data: legacy mock records and local React state; no verified external endpoint.
- Open findings: Collection inputs are not fully wired, deduction button has no handler, refund is local mock state. External deposit, deduction and refund contracts are not verified.
- Required follow-up: typed API contract, Zod schemas, RHF where applicable, TanStack Query/MSW fixtures and handlers, isolated harness, meaningful tests, semantic token fixes, and complete canonical 22-section documentation.
- Runtime test/build: NOT_VERIFIED.

This is an honest migration record, not a finished documentation or compliance artifact.

## RBG-S21C — Legacy shared demo-seed fixture ownership
` owner_security_deposit_records_mocks/fixtures/OwnerSecurityDepositRecordsSeedFixtures.ts ` contains the original `spg_deposits` browser demo seed records as a fresh factory `createOwnerSecurityDepositRecordsSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls it at the original collection position and retains the existing storage write. This is separate from feature-local UI samples, API/MSW contracts and live data; no new UI wiring or business behavior. The original record expressions, IDs, field values and date calculations are retained. Source-only; no runtime qualification.
