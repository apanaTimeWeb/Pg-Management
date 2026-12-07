# Feature controls — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep Feature flags; system version in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Existing mock-driven feature state; actual flag mutation contract unverified.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
