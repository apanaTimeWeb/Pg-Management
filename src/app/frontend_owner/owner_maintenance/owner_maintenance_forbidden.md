# Owner Maintenance — Domain Boundaries
- Keep maintenance_contracts and maintenance_preventive as autonomous capability leaves. No per-table or per-modal business submodules.
- Preserve all existing AMC, preventive, complaint log and sample task behavior; do not remove complaint log before ownership and navigation reconciliation.
- No invented endpoints, cross-feature business imports, new persistence or backend changes.
- Legacy route entries are routing-only; do not duplicate source implementation. No runtime, security audit or CI changes in structural batches.
