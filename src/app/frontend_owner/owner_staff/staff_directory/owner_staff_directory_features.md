# Staff directory — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S07A.

## RBG Closure Ledger
| Finding | Bounded resolution |
|---|---|
| F01 All Staff business screen directly in legacy route | Relocated |
| F02 Managers business screen directly in legacy route | Relocated as role view |
| F03 Cooks business screen directly in legacy route | Relocated as role view |
| F04 Duplicate sample collection, search, table and modal code | Consolidated with view-specific behavior |
| F05 Missing canonical leaf entry and domain shell | Created |
| F06 Legacy literal navigation paths and missing typed route map | Typed config, sidebar and temporary redirects established |
| F07 Missing master/leaf documentation | Partial source-based documents added |
| F08 Missing host dependency inventory | Added; standalone compilation unverified |

## Autonomous Submodule Physical File Ledger
| Category | Planned physical files |
|---|---|
| Business component | 1 |
| Leaf route | 1 |
| URL config | 1 |
| Host contract | 1 |
| Leaf documentation | 3 |
| Domain documentation | 3 |
| Domain layout and redirect | 2 |

## Preserved behavior
- Same sample collection, name/ID search, salary, property, role, contact/status table, row controls and empty state. All Staff shows all rows; Managers exact Property Manager match; Cooks substring Cook match (includes Head Cook).
- All Staff modal shows Name and Role fields; manager/cook modals show only Name with original placeholders. Original fixed creation defaults retained: New Employee and New Manager with Property Manager role and 20000 salary; New Cook with Cook role and 15000 salary. Existing local ID generation and independent state preserved by keyed remount.
- Existing service-backed Team pages and service remain unchanged. No live provisioning or payroll mutation introduced.

## Canonical Rules Verification Sweep
- Planned 17 changed paths (pre-commit tree diff required); exact source specialization modulo trailing whitespace required. No build/runtime verification claim.
- Existing form fields are not connected to local save; View/Edit controls have no handlers. Local demo rows are not authoritative staff accounts. Original random ID generation can collide; raw styling and ts-nocheck remain.
- One executable component, not final five-gate qualification. No artificial submodules for role filters. Query-specific active sidebar styling remains an existing gap.
- Existing Team account provisioning uses an insecure default credential fallback and browser-store services; no new exposure or changes in S07A. Backend authority, schema, localization, UI tokens, complete 22-section docs, isolated harness/MSW, build/typecheck and runtime pending. AGENTS.md requires installed Next.js docs; unavailable through connector.

Baseline: `f74c3593a2c64ea9951e3b27253b2d2394bcb42f`. Planned workload 17 changed paths including 3 legacy deletions. All three physical ledgers are partial checkpoint records, not final delivery certification.
