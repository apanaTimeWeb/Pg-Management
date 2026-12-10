# Enquiries — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Original Enquiries screen and pending filter preserved. Mock application rows do not represent verified CRM records. Existing enquiry service remains at original path pending consumer closure.

Separate CRM candidate retained per approved domain map. Actual OwnerEnquiries.ts stores Enquiry with new/contacted/closed status; original screen instead displays application mocks with Pending default. CONTRACT_MISSING for conversion and query integration; no fabricated API or status translation.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.

## RBG-S21D — Legacy shared operational demo seed
`owner_crm_enquiries_mocks/fixtures/OwnerCrmEnquiriesSeedFixtures.ts` contains the original `spg_enquiries` browser demo seed records as a fresh factory `createOwnerCrmEnquiriesSeedRecords`. The existing role host `owner_lib/owner_mock_seed.ts` calls the factory at the original collection position and retains the existing storage write. Original IDs, record expressions, property relationships, and date calculations are unchanged. This is distinct from existing feature-local UI samples, API/MSW contracts and live data; no new UI wiring, status translation, storage or business behavior. Source-only; no runtime qualification.
