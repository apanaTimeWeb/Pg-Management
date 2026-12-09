# Owner Payroll — Domain Map

Status: PARTIAL — RBG-S06H relocation-only checkpoint.

## Ownership
Independent payroll capability, distinct from staff profile management and internal accounting. Existing SalaryPayment model and local salary-payment collection establish source-level ownership evidence; actual backend and transactional contracts are not verified. Existing service also creates accounting expenses via legacy dependencies; do not duplicate or decompose it without consumer and aggregate verification.

## Candidate capability
- `payroll_disbursements/`: four original payroll components relocated byte-for-byte, preserving staff/role/property/month filters, totals, pagination, payment recording and existing demo setup behavior. Temporary old-path import adapters preserve existing exports and prop interfaces; main retains old child imports for now.
- Canonical route and legacy redirects preserve existing access paths. New primary sidebar entry deliberately deferred: pre-existing demo setup action has destructive property mutations and insecure default credentials, and current authorization boundaries are unverified. Do not execute or promote the demo setup action. Security remediation and safe navigation activation require a dedicated bounded repair.
- Existing root error/loading and legacy URL config retained pending consumer closure. Domain forbidden/theme master docs and full leaf docs remain incomplete.

Baseline: `53b526f9b055346c61e5b281269d3714dff8a6fb`. Planned workload: 18 changed paths. Source identity and route/scope checks required before commit. Runtime and final architecture verification pending.
