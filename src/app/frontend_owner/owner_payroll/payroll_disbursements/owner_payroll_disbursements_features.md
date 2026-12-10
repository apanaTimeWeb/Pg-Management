# Payroll disbursements — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06H.

## Structural findings and bounded closure
1. Main payroll business component outside canonical leaf; relocated as original Git blob.
2. Salary-payment modal outside canonical leaf; relocated as original Git blob.
3. Payroll metrics and filters component outside canonical leaf; relocated as original Git blob.
4. Payroll table and pagination component outside canonical leaf; relocated as original Git blob.
5. Missing canonical leaf route and root redirect/layout; established without changing existing business source.
6. Missing canonical typed route; added and legacy /owner/payroll compatibility redirect established. Existing /frontend_owner/owner_payroll page redirects to the leaf.
7. Missing leaf documentation trio; partial source-grounded artifacts and domain map added/updated.
8. Missing host dependency inventory; documented existing imports in contract file. Standalone compilation remains unverified.

## Preserved behavior
- Original four component blobs identical: monthly navigation, role/property filters, staff totals, pending/paid payout metrics, table, pagination, payment modal with UPI/Cash/Bank Transfer modes, optional reference field, processing state, success/error handling, existing service invocation and local demo setup control.
- Existing salary-payment service and accounting expense side effects untouched. No new real money transfer or external API introduced. Old component exports and prop interfaces retained via temporary re-export adapters. Existing main child imports resolve through these adapters; direct canonical imports and exported identifier normalization are pending.

## Security and contract blockers
- P0: existing demo setup deletes/recreates property records using name-based matching without a verified owner boundary and provisions staff with a hardcoded default password; it also creates sample salary-payment records. No execution, credential disclosure or expanded UI exposure in this checkpoint. Retained only for source-level preservation; security repair and authorization verification required before production use. New primary navigation deferred deliberately.
- P0/P1: existing local salary payment mutation lacks verified idempotency and transaction atomicity, and posts expense to first owner property rather than verified staff assignment. Existing demo browser storage, cross-feature service calls, delayed mutations, weak filtering, any/unknown and ts-nocheck remain open. No production financial integrity assertion.
- Four executable components below target 5–20; service decomposition, direct local imports, root compatibility cleanup, domain master documentation trio, 22-section leaf docs, semantic tokens, localization, API/schema/authorization, MSW/harness, typecheck/build and runtime remain NOT_VERIFIED.
- Repository AGENTS.md requires installed Next.js guides; node_modules documentation and local runtime are not accessible through this connector. No framework/runtime verification claim.

Baseline: `53b526f9b055346c61e5b281269d3714dff8a6fb`. Planned workload 18 changed paths. Verify original blob identity and all adapters, route config and redirect before commit.

## RBG-S22G — Payroll-specific service internals
- `owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsCreatePayment.ts`: existing spread-first salary record construction, pay ID, Paid status, three independent ISO timestamp expressions, owner attribution and deletion flag. Generic record input preserves the existing loose index-signature-backed service input; the literal type annotation is type-only. Public SalaryPayment and processPayment signature remain in OwnerPayroll.
- `owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsMonthlyProjection.ts` and `owner_payroll_disbursements_types/OwnerPayrollDisbursementsProjectionInputs.ts`: original owner/month/year/non-deleted payment filter, first staff-profile-ID payment match, staff identity/salary fields, isPaid and paymentDetails projection. Narrow structural inputs preserve payment detail type and staff role type without importing sibling service types.
- Original Team lookup precedes payment read and filter; salary insert precedes existing dynamic finance/property lookup and conditional first-property expense posting. Expense category/amount/description and errors unchanged. No independent processPayment session/owner guard, audit write or external disbursement is added; existing local-store limitations remain. Main, salary calculations, demo setup, host contract, routes and existing imports unchanged.
- Exact inverse source reconstruction checked against baseline `3921dbdcf688610e82c3e530380de7ee4da92118`; structural-only batch, no runtime, backend, security audit or CI verification. No production or portability qualification.

## RBG-S22V — Payroll expense posting retained boundary

At `ac57e90034df3873cf9e2c47b8cd9e62b1e787ec`, re-read OwnerPayroll and exact S22G payment constructor/monthly projection, Main and host contract. processPayment inserts salary record first, then requires ./OwnerFinance and ./OwnerProperties, lists properties by data.ownerId and conditionally creates staff_salary expense assigned to first property with original amount and Salary: name (role) - locale month/year description. Returns original payment even if no property, errors remain unhandled in service; no rollback or deduplication. getPayrollStatus still reads Team before stored payments, filters owner/month/year/nondeleted and matches staff profile ID. Existing Main uses payrollApi for both payment processing and demo setup. Keep cross-domain orchestration and both relative imports; no standalone posting abstraction, new workflow, actual payment or additional validation. Existing S07/S22G contracts and demo behavior unchanged. Source-only; no runtime or full architecture qualification.
