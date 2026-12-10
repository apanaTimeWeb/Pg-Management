# Payroll disbursements — Boundaries

- Do not execute or promote the existing destructive demo setup or expose its default credentials.
- Do not invent external salary transfers, authorization, accounting postings or idempotency guarantees.
- Do not merge staff profiles, property provisioning or internal accounting into payroll.
- Preserve legacy behavior at source level while recording security blockers; no new business persistence or production compliance claim.

### RBG-S22G structural boundary
Keep one implementation of the extracted payroll record construction and monthly projection. Do not change spread precedence, pay ID, independent timestamp calls, Paid status, owner/month/year/deletion filter, first staff-profile match, salary amounts or paid/null semantics. Keep salary insert before existing expense side effects and retain public OwnerPayroll imports until exhaustive consumer closure. No new authorization, audit, external transfer or idempotency contract; existing S06H restrictions and S07 safeguards remain in force.
