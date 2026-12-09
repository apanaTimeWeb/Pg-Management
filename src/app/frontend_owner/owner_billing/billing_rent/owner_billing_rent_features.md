# Billing rent — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06A.

## Structural findings and bounded closure
1. Rent business implementation was directly in legacy `fees_payments/rent/page.tsx`; relocated.
2. Dues business implementation was directly in legacy `fees_payments/dues/page.tsx`; relocated and consolidated.
3. Duplicate source: both 169-line pages have identical mock data, table, modal, filters and controls; only export identity, default filter, heading and description differ. One parameterized component preserves those differences.
4. Canonical rent leaf route absent; validated view dispatch and keyed remount established.
5. Billing root redirect and navigation layout absent; thin shell established.
6. Canonical typed routes absent; Rent and Dues sidebar entries redirected to typed destinations. Old URLs retain compatibility via host redirects.
7. Domain forbidden/theme and leaf documentation trio absent; partial source-grounded artifacts added, full canonical sections pending.
8. Host-contract inventory absent; relocated screens have no repository host imports. Standalone compile remains unverified.

## Preserved behavior
- Original sample rows, search by student/invoice ID, status options, title and description per view, Add Record modal, local record creation, statement download control, invoice/PDF controls, empty state and all table columns.
- Rent initializes All; Dues initializes Pending exactly as source. Do not silently include Unpaid or change the mock creation default of Paid.
- Existing mock includes monthly rent, fines and security refunds; no authoritative domain/data reclassification in this scope.

## Open findings
- Add Record inputs are not bound to payload; local save inserts fixed demo values. Download Statement, View Invoice and Download PDF controls lack handlers. Status selector is labeled All Types despite filtering statuses. Dues default excludes Unpaid; business intent requires verified contract before changing.
- No verified backend API, financial authorization, idempotency or persistence contract. No claims of live billing. Existing mixed `owner_finance` module, four other fee pages and services remain unchanged.
- Complete canonical docs, token remediation, schema, API, localization, MSW, tests, isolated harness, runtime and five-gate qualification pending.

Baseline: `a536fff877e755b8fc396bc50e85262732cb5591`. Planned file workload: 16 changed paths; actual tree diff verified separately.
