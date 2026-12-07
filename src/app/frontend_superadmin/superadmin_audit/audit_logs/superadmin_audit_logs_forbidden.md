# Platform audit and security — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep Audit logs; login activity; active sessions; security alerts in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Existing audit adapter uses local storage, not a verified server audit trail.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
