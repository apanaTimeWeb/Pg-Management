# Owner Maintenance Preventive — Forbidden Patterns
- Keep sample task demo separate from stored preventive records; do not replace or merge their data.
- Preserve existing sample submit semantics and no-op controls; do not invent CRUD, validation, API, MSW or persistence.
- No cross-feature business imports or duplicate business implementation in route wrappers.
- Use exact root URL config and role/module-prefixed artifacts. Legacy routes remain available.
- No runtime, backend, security audit or CI changes in structural batches.
