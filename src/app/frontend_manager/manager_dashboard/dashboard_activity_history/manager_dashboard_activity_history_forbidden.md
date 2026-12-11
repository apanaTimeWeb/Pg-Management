# Ownership boundaries

- Existing business workflows must not be deleted or silently replaced.
- No imports from sibling business submodules, other roles, parent shared business folders, or barrel files in the target architecture.
- Do not invent endpoints, data fields, permission rules or financial formulas.
- Modals, filters and views belong in the owning submodule; no sub-submodules.
- Do not bypass verified host auth/tenant isolation or use browser storage for production business entities.
- Existing violations are migration debt, not approved exceptions. See the feature map before further repairs.

Specific existing migration debt: Five executable business source files (excluding the mock fixture). Audit data is still mock-only; raw design tokens and absent standalone harness remain. Existing main's @ts-nocheck removed during typed extraction.
