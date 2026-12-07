# Master data — Forbidden

- No sibling feature business imports, no parent shared business folder, no route duplicates or barrel facades.
- Keep PG types; room types; bed types; facilities; student categories; document types; ID proof types; fee types; payment modes; complaint categories; maintenance categories; leave types; visitor types; meal types; expenses; notification types in its verified owning boundary; distinguish independent workflows from local filters and dialogs.
- Existing category editor and create/delete dialogs; category lifecycle contracts not verified.
- Never invent server contracts, bypass server permissions, expose secrets or remove incomplete features. Use semantic tokens and proper validation, confirmations and tests.
- Standalone host adapter requirements remain unverified; no exceptions are approved by this file.
