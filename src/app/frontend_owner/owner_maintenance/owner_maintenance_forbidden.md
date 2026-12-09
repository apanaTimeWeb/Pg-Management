# Owner Maintenance — Domain Boundaries
- Keep maintenance_contracts and maintenance_preventive as autonomous capability leaves. No per-table or per-modal business submodules.
- Preserve all existing AMC, preventive, complaint log and sample task behavior; do not remove complaint log before ownership and navigation reconciliation.
- No invented endpoints, cross-feature business imports, new persistence or backend changes.
- Legacy route entries are routing-only; do not duplicate source implementation. No runtime, security audit or CI changes in structural batches.

### S09B
Do not reintroduce AMC data reads, calculations or table markup at domain root. Keep mixed refresh order and shared KPI values until final composition reconciliation. Do not change unrelated tab behavior.

### S09C
Do not reintroduce preventive schedule reads, overdue calculations or table markup at domain root. Preserve the exact mixed load sequence and original complaint log until S09D ownership reconciliation.
