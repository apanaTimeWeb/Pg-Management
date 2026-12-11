# Student domain ownership boundaries

- Preserve original source and routes; no invented API endpoints, permissions, payment/settlement rules or state changes.
- No sibling business imports, cross-role business imports, role-level business buckets or sub-submodules in the target architecture.
- Modal, checklist steps and status filters belong inside the owning submodule. Route entries must stay thin.
- Do not persist sensitive student, guardian, document, credential or financial data in browser storage in production. Never confuse demo state with authoritative backend outcomes.
- Existing manager_lib and cross-role dependencies are migration debt, not approved exceptions. Verify actor, tenant and property access in backend before claiming enforcement.

Specific unresolved debt: Hardcoded manager actor and mock staff records; any/@ts-nocheck; raw dialogs/legacy styling; no live attendance report, historical-date contract, idempotency or standalone harness.
