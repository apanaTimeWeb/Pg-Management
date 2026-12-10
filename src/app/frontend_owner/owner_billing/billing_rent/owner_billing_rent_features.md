# Billing rent — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06A, RBG-S06B and RBG-S06C.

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

## RBG-S06C — Fines and Refunds structural findings

1. Fines business implementation remained at legacy `fees_payments/fines/page.tsx`; consolidated into the canonical view.
2. Refunds business implementation remained at legacy `fees_payments/refunds/page.tsx`; consolidated into the canonical view.
3. Both 169-line pages share the existing UI, sample data and handlers except export identity, heading, description, default status and inserted mock-record fields; these differences are parameterized without additional duplicated implementations.
4. Canonical view dispatch lacked fines/refunds; validated query dispatch and keyed remount extended.
5. Typed route map lacked fines/refunds; both destinations added.
6. Domain layout lacked fines/refunds links; navigation completed for six legacy fee views.
7. Sidebar used legacy literal paths; typed navigation and temporary host redirects established.
8. Domain and leaf documentation lacked fines/refunds relocation and per-view insertion semantics; source-derived record updated.

## Source preservation and remaining limitations
- Fines opens Unpaid; mock Save inserts Late Fine, 500, Unpaid, method '-'. Refunds opens Processed; mock Save inserts Security Refund, 5000, Processed, method Bank Transfer. Existing Rent, Dues, Payments and Receipts retain Monthly Rent, 5000, Paid, UPI on mock Save. No inference of actual currency transactions, refunds or payment settlement. Existing Add Record inputs remain unbound; statement and invoice/PDF actions remain unwired.
- All six view labels, descriptions, sample data, controls, status filtering and independent local state preserved. Keyed remount resets state when view changes. Existing query-specific sidebar highlight gap remains documented.
- The legacy fee folder is removed only when tree verification confirms both remaining pages are gone. The separate Security Deposit domain and mixed Finance module/services are untouched. Production aggregate boundaries, proper capability naming, file-count qualification, 22-section docs, API/authorization/idempotency, local harness, typecheck/build and runtime remain NOT_VERIFIED.
- Baseline: `9e4d24e20e05064403080505e6bb78779506739b`. Planned workload: 10 changed paths. Pre-commit source/tree verification required.

## RBG-S21E — Legacy shared financial demo seed
`owner_billing_rent_mocks/fixtures/OwnerBillingRentInvoicesSeedFixtures.ts` and `owner_billing_rent_mocks/fixtures/OwnerBillingRentPaymentsSeedFixtures.ts` own the existing rent invoice and linked payment browser seed arrays (10 and 6 records respectively). The existing role host calls both factories at their original array creation positions and retains the original spg_invoices and spg_payments writes. Exact IDs, amounts, status, payment modes, property/student/invoice relationships and date expressions are retained. Ownership follows the existing rent/dues/payments/receipts views; the existing UI sample dataset is separate and not wired to these records. Legacy Finance and Dashboard consumers and storage services remain unchanged. No production aggregate, API/MSW contract, settlement or accounting correctness is asserted. Source-only.

## RBG-S22M1 — Shared Finance billing internals
`owner_billing_rent_utilities/OwnerBillingRentCollectionTotals.ts` and `OwnerBillingRentCreateCashPayment.ts` own original payment amount sum, non-paid invoice amount sum with exact toLowerCase comparison, and cash payment construction (pay ID, caller method cast, property/student/amount/reference, three separate timestamps and actor fields). Original read order PROPERTIES/INVOICES/PAYMENTS/EXPENSES remains; payment insert precedes conditional invoice paid update, student lookup and Math.max dues deduction. Electricity update/read/student lookup/dues addition unchanged. Public Finance wrapper/types and Manager Finance calls unchanged. No new authorization, financial validation, audit, settlement or API. Existing return/error behavior, S21E and Dashboard/Payroll S22 helpers retained. Exact inverse reconstruction against `f01414f9d8db28be8cf880540b954ce37b824ccf`; source-only.

## RBG-S22M2 — Finance auto-seed and monthly invoice ownership
`owner_billing_rent_mocks/fixtures/OwnerBillingRentFinanceDemoPayment.ts` and `OwnerBillingRentFinanceDemoInvoice.ts` own exact original two demo payment records and one pending invoice, each constructed only at its original insertion site. Fixed dummy IDs, methods, amounts, reference strings, August 2026 month, date calls, actors and deletion flags unchanged. `owner_billing_rent_utilities/OwnerBillingRentCreateMonthlyInvoice.ts` owns original monthly invoice construction, after original student update. OwnerSeed retains no-property guard, locale month calculation, active/on_notice non-deleted student predicate, exact property/month invoice filter, original existing-invoice snapshot, student-ID lookup, 20% referral Math.round and reward decrement, dues arithmetic, same now instance, conditional student update, fifth-day local date expression in helper, insert and createdCount. No correction to pre-existing duplicate or partial-write semantics. S21E role seed, S22M1, public service/type paths and Manager Finance callers unchanged. Exact inverse reconstruction against `a7faa96388ae8a2d6d0b611a9b48e7d618720713`; source-only, no runtime/build/backend/security/CI.

## RBG-S22V — Monthly rent amount policy and retained Finance lifecycle

Baseline: `ac57e90034df3873cf9e2c47b8cd9e62b1e787ec`; tree `9a28ada66c3a23f36d37f02f26c0bf638cc52974`. Read cumulative S22T/U inventory and pinned OwnerFinance, OwnerStats, OwnerTransactions, OwnerSeed, OwnerTypes, OwnerPayroll; S22M1/M2 and S22G helpers; Billing/Accounting sample views and host contracts; legacy OwnerFinanceMain, Students Directory list/detail, Payroll Main, ManagerApi, Finance hook, Students hook/detail, managerOperations/checkin/enquiries, StudentOperations, StudentStudents, StudentAuth and Student dashboard/rent hooks. Targeted pinned reads only, not exhaustive inbound closure. Existing public paths unchanged.

- `owner_billing_rent_utilities/OwnerBillingRentCalculateMonthlyInvoiceAmount.ts` owns the original rent base, reward eligibility and 20% rounded reduction policy only. Preserve rentAmount || 0, false initial flag, exact short-circuit pendingReferralRewards predicate and property reads, Math.round(invAmount * 0.20), subtraction and true flag. Loose any-valued structural fields preserve original coercion; no new public DTO, validation, clock, storage or referral contract. Host destructures the two results at original point and branches on the computed flag. Reward decrement still reads student.pendingReferralRewards at original update site, both dues patches and timestamps untouched. Exact inverse restores original block from helper and removes its import; no duplicate implementation.
- Monthly seed retains no-property guard, same Date instance and locale long-month/year string, STUDENTS read/filter (active or on_notice, property, nondeleted), INVOICES read/filter (property, exact month, nondeleted), existing snapshot and exact student profile ID duplicate lookup, iteration order, conditional STUDENTS update before invoice construction and insert, and createdCount. Helper does not allocate ID or construct invoice early. S22M2 invoice helper keeps fifth-day local date, lowercase pending, profile ID and exact notes. Original return (undefined for falsy propertyId) and all write expressions remain. No duplicate snapshot refresh or partial-write behavior repair.
- Finance listInvoices is a direct property/nondeleted stored filter, not student getInvoices with auto-seed/sort. Stats reads PROPERTIES then INVOICES/PAYMENTS/EXPENSES; owner filter lacks deleted check; no time filter; S22M1 totals include all selected payments and non-paid case-insensitive invoices, and expense sum. Keep original public Invoice/Payment/Expense shapes and financeApi exports.
- Cash payment builds record, inserts PAYMENTS, then only with invoiceId updates invoice lowercase paid, reads STUDENTS by exact data.studentId and conditionally writes Math.max(0, (student.duesAmount || 0) - data.amount!). Electricity update writes invoice amount/image and actor/time, reads invoice, then exact student ID lookup and conditionally adds full amount to dues. db.update itself reads collection and overrides updatedAt with a new timestamp; do not replace writes with alternate operations. Repeat electricity calls can accumulate dues again; no idempotency/validation or adjustment invented. Keep multi-entity storage orchestration and simple getters in shared host.
- Existing ManagerApi exposes financeApi (missing OwnerFood dependency retained). useManagerFinance calls seedMonthlyInvoices then listInvoices and maps profile IDs, records cash payment with invoice amount and cash method, reloads; useManagerStudents also seeds then lists, compares status !== 'Paid' case-sensitively. OwnerFinanceMain uses getStats. Owner and Manager student details call StudentOperations.getInvoices(user.id) and Owner finance updateElectricityBill. StudentOperations.getInvoices filters exact student ID, seeds three 8500 Pending Rent invoices if none, then sorts due dates; its payInvoice records OnlineMock/completed with invoiceId, marks Paid, finds student by profile OR user ID and increments PG score and deducts dues. These differ from Owner cash payment and monthly invoice paths. Preserve status casing, ID mismatches, method vs mode fields, property filters, error/return semantics and distinct workflows.
- Referral evidence: Student dashboard handleReferralSubmit dynamically imports StudentAuth and selects mod.api || mod.authApi || mod, calls api.managerEnquiries.create with propertyId, name, phone, referredByStudentId=profile.userId and notes, and displays 20% promise. Actual StudentAuth only exports authApi login/logout/currentUser/changePassword; no managerEnquiries member. This is an existing unresolved contract, not a verified end-to-end referral. Manager enquiry creation records referredByStudentId; updateStatus updates ENQUIRIES, if booked/converted from neither previous status and referral exists finds student by userId, increments (Number(student.pendingReferralRewards) || 0) + 1, then audit. Manager check-in invokes conversion after its other writes; student profile type has optional pendingReferralRewards. Do not reconnect the dashboard or alter reward grant/idempotency. Billing owns consumption arithmetic, Manager CRM owns existing grant behavior. Owner directory 5% PG-score prompt only sets discountApplied; it is independent from monthly 20% reward path. No new referral aggregate.
- S21E role seed invoices use YYYY-MM and title-case statuses; payments use mode/status/paidAt and invoiceId. Finance auto-seed is distinct: global expenses-length gate, first owner property, five expense records then two payments then pending August 2026 invoice. Neither is interchangeable with monthly invoices or StudentOperations demo. Existing seed helpers untouched.
- Billing Rent Main remains independent local sample state (six views), no financeApi import; host-stubs empty. No sample wiring or new backend interface. Cross-role services retained; no full rulebook or architecture closure. Source-only, no runtime/build/backend/security/CI checks.
