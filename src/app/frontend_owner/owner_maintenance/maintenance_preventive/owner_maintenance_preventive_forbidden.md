# Owner Maintenance Preventive — Forbidden Patterns
- Keep sample task demo separate from stored preventive records; do not replace or merge their data.
- Preserve existing sample submit semantics and no-op controls; do not invent CRUD, validation, API, MSW or persistence.
- No cross-feature business imports or duplicate business implementation in route wrappers.
- Use exact root URL config and role/module-prefixed artifacts. Legacy routes remain available.
- No runtime, backend, security audit or CI changes in structural batches.

### S09C
- Preserve spg_preventive_schedule, exact property filter, lack of deleted filter, original Overdue predicate, status fallback, date formatting and read-only table.
- Do not reintroduce stored schedule reads or KPI calculations in the domain parent. Do not change sample default or unrelated views. Only the routing-only management host composes schedule data/table; it owns no business calculations.

- Keep the canonical Main view selection and fixed sample legacy redirect. No sibling leaf business imports.
