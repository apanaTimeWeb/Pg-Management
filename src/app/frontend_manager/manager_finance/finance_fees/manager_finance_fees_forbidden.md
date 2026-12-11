# Finance ownership boundaries

- Do not change invoice or grocery arithmetic, money units, settlement rules, category mappings or permission rules without verified requirements. Never invent a financial API, a receipt, an audit event or a payment confirmation.
- Fees and expenses own separate business lifecycles; no sibling business imports, role-wide business buckets or sub-submodules. Legacy ManagerApi transitively uses Owner services and remains a migration gap, not an approved exception.
- The Manager role and assigned property UI guard are not backend authorization. Do not bypass the owner-scoped expense reader or activate the preserved expense mutation before a verified manager-specific write contract is supplied.
- Full cash settlement is the only existing connected payment mutation. Never interpret a partial amount, another payment mode, a stale paid invoice or a different property as an authorized full settlement. No new write path or real payment gateway introduced.
- No raw PII logging, fabricated balances, unverified ledger totals or new browser persistence. Existing local storage and non-atomic writes remain release blockers.
- Do not delete original business source to satisfy structural limits. Internal filters, receipt controls, form dialogs and history views are not separate lifecycle modules.

Specific outstanding gaps: CONTRACT_MISSING: authoritative invoice breakdown, partial payments, receipt/reminder delivery, transaction history, daily collection, upcoming classification, idempotency and atomic settlement. Host browser storage/cross-role API, mandatory locales, full MSW scenarios, host stubs, harness, semantic tokens and retained suppressions remain unresolved.
