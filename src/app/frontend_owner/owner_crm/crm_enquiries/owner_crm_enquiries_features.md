# Enquiries — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Original Enquiries screen and pending filter preserved. Mock application rows do not represent verified CRM records. Existing enquiry service remains at original path pending consumer closure.

Separate CRM candidate retained per approved domain map. Actual OwnerEnquiries.ts stores Enquiry with new/contacted/closed status; original screen instead displays application mocks with Pending default. CONTRACT_MISSING for conversion and query integration; no fabricated API or status translation.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.

## RBG-S21D — Legacy shared operational demo seed
`owner_crm_enquiries_mocks/fixtures/OwnerCrmEnquiriesSeedFixtures.ts` contains the original `spg_enquiries` browser demo seed records as a fresh factory `createOwnerCrmEnquiriesSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original collection position and retains the existing storage write. Original IDs, record expressions, property relationships, and date calculations are unchanged. This is distinct from existing feature-local UI samples, API/MSW contracts and live data; no new UI wiring, status translation, storage or business behavior. Source-only; no runtime qualification.

## RBG-S22I — Public enquiry record construction
- `owner_crm_enquiries_utilities/OwnerCrmEnquiriesCreateRecord.ts` contains the exact original record expressions. Generic record input retains the existing loose index-signature-backed input; the status literal annotation is type-only. Preserve `createId('enq')` before `...data` (including original caller override semantics), fixed new status after the spread, two independent ISO timestamps, public actor fields and non-deleted flag. Original public service retains its typed record assignment and single `return db.insert(STORAGE_KEYS.ENQUIRIES, enq)`; errors propagate unchanged.
- OwnerEnquiries implements create only: no owner/property authorization predicate, listing, status transition, follow-up, conversion, audit write or verified transport exists in this service. Manager enquiry operations (including referral rewards and audit writes) are separate existing implementations over the same storage key; Owner Dashboard also reads that collection. Do not merge these contracts or map service statuses to Owner mock application statuses or S21D seed statuses. Existing consumers and S21D fixture/write remain untouched.
- Exact inverse source reconstruction checked against baseline `bb008d29057ba4cf467916be5eadba846b2dacb2`; structural-only batch, no runtime, backend, security audit or CI verification. No production or portability qualification.
