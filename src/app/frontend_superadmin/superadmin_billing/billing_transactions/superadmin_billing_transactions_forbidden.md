# Billing and payments — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep Transactions; subscription payments; invoices; refunds; failed payments; outstanding dues; revenue reports in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Existing main has hardcoded invoices/refunds; settlement and gateway sidebar tabs require reconciliation.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
