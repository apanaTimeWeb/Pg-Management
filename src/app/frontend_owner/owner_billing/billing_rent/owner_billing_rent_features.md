# Billing rent — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06A and RBG-S06B.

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
- No verified backend API, financial authorization, idempotency or persistence contract. No claims of live billing. Existing mixed `owner_finance` module and services remain unchanged. Fines and Refunds remain outside RBG-S06B.
- Complete canonical docs, token remediation, schema, API, localization, MSW, tests, isolated harness, runtime and five-gate qualification pending.

Baseline: `a536fff877e755b8fc396bc50e85262732cb5591`. Planned file workload: 16 changed paths; actual tree diff verified separately.

## RBG-S06B — Payments and Receipts structural findings

1. Payments business UI remained at legacy `fees_payments/payments/page.tsx`; relocated as a view of the existing canonical component.
2. Receipts business UI remained at legacy `fees_payments/receipts/page.tsx`; relocated as a distinct view of the existing canonical component.
3. Both 169-line implementations duplicate each other (export, title and description differences only) and the current Rent/Dues implementation (also initial status). Consolidated without duplicating business code.
4. Canonical route dispatch did not recognize the two views; validated query dispatch and keyed remount extended.
5. Typed route map omitted Payments and Receipts; both destinations added.
6. Domain shell navigation omitted Payments and Receipts; both links added.
7. Sidebar Payments and Receipts used old literal paths; replaced with typed routes, and host redirects preserve old URLs.
8. Domain and leaf documentation omitted migrated Payments/Receipts behavior and contract gaps; updated from source evidence.

## Source preservation and remaining limitations
- Both original views initialize Paid, have identical sample rows, search, filters, Add Record modal, fixed local mock save and invoice/download controls. No real collection, receipt issuance, authorization, idempotency or API behavior is inferred. Existing unbound inputs and unwired controls remain open defects.
- Each view keeps its existing name and initial filter; keyed remount resets independent local state as on the original separate pages. Rent and Dues behavior remains unchanged.
- Canonical `billing_rent/` naming is a compatibility decision for this checkpoint, not proof of correct final aggregate boundaries. Five-gate executable-file count, standalone harness, schema/API and full documentation remain open. Query-specific active sidebar styling is a known existing navigation gap, not repaired in this scope.
- Fines, Refunds and the mixed finance implementation remain unchanged; no financial API contract fabricated.
- RBG-S06B baseline: `c54889474b3b84c2f493b2fc5e21c70ef87817ca`. Planned workload: 10 changed paths. Source and tree diff verification before commit; build and runtime NOT_VERIFIED.
