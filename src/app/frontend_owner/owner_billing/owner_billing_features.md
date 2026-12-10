# Owner Billing — Domain Map

Status: PARTIAL — bounded structural migration RBG-S06A, RBG-S06B and RBG-S06C.

## Scope and ownership
Student-facing financial records. Keep customer billing distinct from internal accounting. Actual invoice/payment/expense/deposit aggregate boundaries require source and supplied-contract verification. No new service or persistence introduced.

## Candidate capabilities
- `billing_rent/`: all six legacy fee pages (Rent, Dues, Payments, Receipts, Fines, Refunds) are consolidated into one parameterized demo record implementation. Original labels, filters and per-view creation defaults are preserved. Fines and Refunds have distinct mock insertion values, not verified operational collection or refund workflows.
- The former `fees_payments/` page implementations have been fully relocated; temporary host redirects preserve their URLs. Existing directory name and canonical URL retained for compatibility. This is not a claim that all production invoice/payment/receipt/fine/refund aggregates are identical; final naming and ownership must be revisited against verified contracts.
- `owner_finance`: mixed service-backed income, expenses, invoices, deposits and related components remain intact. Do not move or duplicate mixed-domain service code until consumer and aggregate ownership closure.

Baseline: `a536fff877e755b8fc396bc50e85262732cb5591`. Full documentation, schema/API, business isolation, runtime and delivery verification pending.

RBG-S06B baseline: `c54889474b3b84c2f493b2fc5e21c70ef87817ca`. Ten changed paths planned (including both legacy deletions). Payment and receipt services are not invented; existing mixed finance module remains outside this RBG.

RBG-S06C baseline: `9e4d24e20e05064403080505e6bb78779506739b`. Ten changed paths planned (including both legacy deletions). No new financial service, real money movement or persistent mock storage. Mixed Finance and separate Security Deposit remain outside this RBG.

## RBG-S22M1 — Existing Finance billing calculations
Canonical billing_rent now owns original payment revenue/pending invoice totals and cash payment record construction. Mixed Finance host retains owner/property filters, invoice and student mutation orchestration, electricity updates and existing public contracts. Seed-specific separation remains RBG-S22M2. No sample wiring or new payment contract.

## RBG-S22M2 — Finance invoice and payment seed internals
Billing owns original per-insert Finance auto-seed payment and pending invoice fixtures plus monthly invoice construction. OwnerSeed retains all gates, monthly date expression, active-student and existing-invoice filters, referral discount and student update branches, original insertion order and createdCount. No UI wiring or new recurring billing workflow.
