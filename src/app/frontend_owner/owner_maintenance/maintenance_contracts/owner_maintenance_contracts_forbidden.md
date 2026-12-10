# Owner Maintenance Contracts — Forbidden Patterns
- Do not invent API endpoints, CRUD actions, MSW fixtures, server permissions or new persistence.
- Preserve spg_amc_contracts, property matching, deleted exclusion, date/amount formatting, status labels, tel links, empty state and exact KPI formulas.
- No cross-feature business imports. Only the documented route-group management host composes this leaf for the existing aggregate screen; never move business implementation into routing infrastructure.
- Use exact root URL config, prefixed folders and direct imports. No duplicate tables or facades.
- Keep preventive schedule, complaint log and sample behavior intact. No runtime/backend/security audit/CI changes in structural batches.

- Canonical leaf page must remain independent; no cross-leaf imports or new shared data logic.
