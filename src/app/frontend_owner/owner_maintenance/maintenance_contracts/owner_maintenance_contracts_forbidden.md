# Owner Maintenance Contracts — Forbidden Patterns
- Do not invent API endpoints, CRUD actions, MSW fixtures, server permissions or new persistence.
- Preserve spg_amc_contracts, property matching, deleted exclusion, date/amount formatting, status labels, tel links, empty state and exact KPI formulas.
- No cross-feature business imports. The existing mixed wrapper temporarily composes this leaf; do not move business implementation back into it.
- Use exact root URL config, prefixed folders and direct imports. No duplicate tables or facades.
- Keep preventive schedule, complaint log and sample behavior intact. No runtime/backend/security audit/CI changes in structural batches.
