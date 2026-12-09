# Vendors directory — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S06F.

## Structural findings and bounded closure
1. Vendor business screen directly in legacy `accounts/vendors/page.tsx`; relocated into canonical vendor leaf.
2. Vendor entity and workflow distinct from accounting transactions, yet sidebar nested Vendors inside Accounts; independent Vendors primary item established.
3. Vendor creation dialog was embedded in the page; extracted as a local component with original parent-owned state mutation and close/save handlers.
4. Vendor KPI cards embedded in the page; extracted with original search-filtered active count and due sum passed as props.
5. Canonical domain shell and leaf route absent; thin layout, root redirect and leaf entry created.
6. Typed route map absent; sidebar uses typed destination and temporary redirect preserves legacy URL.
7. Domain forbidden/theme and leaf documentation trio absent; partial evidence-based docs added and Accounting domain map corrected.
8. Host-contract inventory absent; relocated code has no external repository host imports. Standalone compilation remains unverified.

## Source preservation
- Original vendor fixtures, name/ID search, active count, pending dues sum, contact/service/status table, empty state, Add Vendor fields, fixed local record creation, Cancel/close, CSV, month filter and row controls retained. Original heading and styles unchanged.
- Dialog and metrics extracted from existing JSX, not padded with invented business logic. Main owns all state; no new shared state. Three executable components, below the recommended 5–20 source-file target; no final qualification claim.

## Open findings
- Vendor Name and Service Category fields are not bound to save; original local save inserts New Vendor/Broadband, zero dues, contact '-', Active. Export CSV, Month Filter and row actions are unwired. Existing sample contacts and dues are not authoritative data. No verified backend vendor lifecycle, authorization, schema, idempotency or API contract.
- Legacy `@ts-nocheck`, inline mock fixtures, raw colors, form/accessibility gaps, documentation completeness, API/MSW/standalone harness, build/typecheck and runtime remain open.
- Baseline: `c8fcc49c0579274e9b3b4a68257ee5a1aa2dc717`. Planned workload 18 paths. Pre-commit tree and extracted-source parity verification required.
