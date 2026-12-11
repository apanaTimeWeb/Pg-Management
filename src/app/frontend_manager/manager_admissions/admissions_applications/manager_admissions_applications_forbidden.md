# Admissions ownership boundaries

- Do not import sibling submodule business implementations or other role business code. Existing manager_lib calls are transitional dependencies, not approved target architecture.
- Do not invent live API endpoints or change the mapping of enquiry status to admission stages without verified contracts.
- Keep status filters, candidate details and modal steps inside their owning submodule; no sub-submodules or parent business shared buckets.
- Never treat UI selection as tenant authorization; never publish contact data in logs or demo screenshots.
- Do not silently remove existing code, replace mocks with invented real data, or claim successful persistent mutations when only local state changes.

Specific outstanding gaps: CONTRACT_MISSING: persistent application mutation, verified room allocation, owner approval, new enquiry submission. Existing raw prompts, alert, hardcoded colors, absent standalone harness and incomplete action wiring.
