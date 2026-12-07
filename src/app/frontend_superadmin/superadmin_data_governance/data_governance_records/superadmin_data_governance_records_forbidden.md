# Data governance — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep Import data; export data; duplicate detection and review in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Existing duplicate workflow and import/export controls require verified server contracts.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
