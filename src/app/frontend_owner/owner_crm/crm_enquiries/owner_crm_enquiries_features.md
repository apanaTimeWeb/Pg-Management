# Enquiries — Feature migration record

Status: PARTIAL / NOT_VERIFIED

Original Enquiries screen and pending filter preserved. Mock application rows do not represent verified CRM records. Existing enquiry service remains at original path pending consumer closure.

Separate CRM candidate retained per approved domain map. Actual OwnerEnquiries.ts stores Enquiry with new/contacted/closed status; original screen instead displays application mocks with Pending default. CONTRACT_MISSING for conversion and query integration; no fabricated API or status translation.

Source baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`. Full 22-section documentation, schemas, API, MSW, harness, test coverage and runtime verification pending.
