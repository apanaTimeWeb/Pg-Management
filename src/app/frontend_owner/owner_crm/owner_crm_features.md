# Enquiries — Domain map

Status: PARTIAL / NOT_VERIFIED

- Canonical candidate: `owner_crm/crm_enquiries/`.
- Separate CRM candidate retained per approved domain map. Actual OwnerEnquiries.ts stores Enquiry with new/contacted/closed status; original screen instead displays application mocks with Pending default. CONTRACT_MISSING for conversion and query integration; no fabricated API or status translation.
- Baseline: `f1b50197c4b7d9752e61a5f05d33b0f774a0ca1c`.
- Full five-gate, contract and runtime closure pending.

## RBG-S22I — Shared enquiry service structural separation
At baseline `bb008d29057ba4cf467916be5eadba846b2dacb2`, `crm_enquiries/` owns the existing public enquiry record construction in a single utility. `owner_lib/owner_api/OwnerEnquiries.ts` retains its public Enquiry/enquiriesApi exports, original create input and storage insertion/return contract. Owner application mocks, Manager enquiry service and lifecycle, dashboard collection reads and S21D seed/write order are unchanged. No query, conversion, follow-up, validation or status translation contract added. Source-only; existing qualification blockers remain.
