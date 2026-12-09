# Staff directory — Feature migration record

Status: PARTIAL / NOT_VERIFIED — RBG-S07A and RBG-S07B.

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

## RBG-S07B — Service-backed Team Directory

### RBG Closure Ledger
| Finding | Resolution |
|---|---|
| F01 Team list business component at legacy root | Relocated |
| F02 Embedded filter UI | Extracted locally with original callbacks |
| F03 Embedded member card and role presentation maps | Extracted locally |
| F04 Missing canonical Team view dispatch | Added without changing sample views |
| F05 Missing typed Team route | Added |
| F06 Legacy Team root business rendering | Query-preserving redirect, import adapter retained |
| F07 Host dependency inventory missing for Team | Updated |
| F08 Domain, leaf and theme records incomplete for Team | Updated, partial |

### Autonomous Submodule Physical File Ledger
- Four business components: original sample Main, TeamMain, TeamFilters, TeamCard. Three new executable files; below recommended 5–20 target, no padding. Existing leaf route/config/contract and documentation retained or updated.

### Canonical Rules Verification Sweep
- Original Team session-based list read, name/phone search, role/property filters, URL q/page sync, page reset, nine cards per page, loading skeletons, empty state, profile links and Add Team Member controls preserved. Card/filters use existing props and callbacks; no new data source, service mutation or account creation implementation.
- Existing Team main source is reconstructed with extracted sections and import/identifier normalization. Pre-commit persisted source/tree checks required. Existing sample component unchanged. Legacy root redirect retains query parameters; view is forced to team. Hook clones current query parameters, so view is retained during URL synchronization.
- Original role colors and icons retained. Existing card detail link and create link point at legacy /owner paths; these were not verified as working, and intentionally not activated or rewritten. Actual legacy create/details routes and service remain unchanged. No new Team sidebar item until verified authorization and provisioning repair. Direct canonical route remains existing workflow relocation, not production access approval.
- P0: existing client-side mock session/tenant guard and insecure credential fallback in Team provisioning remain. Directory data uses local browser-store service and owner-context dependencies; no verified backend authorization or entity lifecycle. Existing raw styling, typing suppression and cross-domain dependencies remain. No real account creation or payment execution.
- Build/typecheck, runtime, standalone harness, five-gate qualification and complete docs NOT_VERIFIED. AGENTS.md installed Next.js guides unavailable through connector.
- Baseline: `01dd9364f90010bced2ae6bfa9ca8ed6f7974bfb`. Planned workload 11 changed paths. Temporary legacy adapter remains pending reference closure.
