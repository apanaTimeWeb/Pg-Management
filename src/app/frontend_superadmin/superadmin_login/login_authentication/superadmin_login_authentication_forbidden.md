# Superadmin authentication — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep Sign in; role visibility guard; session; logout coordination in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Mock/localStorage auth only. Server authentication and forced password-change endpoint not implemented.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
