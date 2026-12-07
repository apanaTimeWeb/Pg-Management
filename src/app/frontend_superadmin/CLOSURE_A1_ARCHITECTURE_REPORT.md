# Closure A1 — architecture and dependency isolation

**Disposition: BOUNDED_STATIC_CHECKPOINT_DELIVERED / REPAIR_REQUIRED / FINAL_RELEASE_BLOCKED.** All 593 baseline TypeScript source paths have a hash-backed lexical coverage entry. This is not exhaustive semantic, compiler, security or runtime certification.

- Repository: apanaTimeWeb/Pg-Management
- Branch: gpt_superadmin_review
- Approved baseline: `819bcfaad1b8e11dc7b5d91a9bbde169076fb679`
- Immutable source candidate: `9c4d914e1a53e0bf7480592474bb084dd9bb566e` (tree `c8dbbb038f509d3a8fae5c6a2fd0d0435d1c9860`)
- Approved write scope: `src/app/frontend_superadmin/**`
- Prior evidence: PHASE_4_FINAL_CUMULATIVE_COMPLIANCE_REPORT.md, preserved as historical evidence.
- Original supplied Architecture V1 (5,251 lines), SHA-256 `2a586f4655ed68451157254d9c5bfde7350d79e35a27522acb645de578b0469a`; UI/UX (1,430 lines), SHA-256 `5d74427848daa9c27d6412c18d633e3cc14d53d5f0f5d786d4f8c3326ef4b758`. Both recovered from supplied Library files and hashes verified. Relevant root quarantine, line ceilings, standalone/WET, five-gate, naming, absolute-import and UI ownership rules consulted; not every clause semantically certified.

## 1. Physical source coverage

| Measure | Result |
|---|---:|
| Baseline source paths | 593 |
| Baseline exact Git blobs physically read and independently hash checked | 543 |
| Baseline template reconstructions with exact Git blob hash match | 50 |
| Baseline source coverage by the lexical scan | 593/593 |
| Candidate source paths | 609 |
| Changed/new candidate source blobs individually read and hash checked | 152 |
| Other candidate source paths verified unchanged by tree SHA | 457 |
| Missing/unmapped baseline source paths | 0 |
| Candidate role files before A1 report documents | 819 |
| Source candidate physical path changes (added / removed / modified) | 46 / 30 / 127 |
| Actual mapped moves | 30 |
| Net new source files | 16 |
| Changes outside role | 0 |
| Route and URL-config changes | 0 |

All 30 removed physical paths have explicit destination paths; 26 moved blobs are identical and the other four have import-path updates. No intentional feature deletion. An initial unreferenced extraction candidate had two existing component filename collisions; those existing components were restored and unique preview names used before final source candidate creation. Their original code is retained with canonical import-path updates. No intermediate candidate was placed on the branch.

The companion [CLOSURE_A1_SOURCE_COVERAGE.tsv](CLOSURE_A1_SOURCE_COVERAGE.tsv) contains 593 baseline rows plus 16 new-source rows. Paths are relative to the role root; exact SHA, line count, applicable lexical ceiling, flags, baseline literal specifiers, destination and candidate disposition are supplied. Evidence labels are not claims of semantic compliance. [CLOSURE_A1_DEPENDENCY_EDGES.tsv](CLOSURE_A1_DEPENDENCY_EDGES.tsv) records both snapshots' resolved repository import occurrences.

## 2. Repairs

- Canonicalized 26 flagged filenames and moved four misplaced constants files from utils to constants. All known owning literal consumers updated; no compatibility barrel added. Owning feature maps updated. Exports and data retained.
- Extracted nine owning preview sections from Feature Flags, Dashboard and Subscription Plans mains. New sections have at most 86 physical lines; parent selectors, local fixture state, existing controls, modal behavior and disabled actions retained. This is source-level decomposition, not proof of visual equivalence.
- Removed seven actual file-wide TypeScript nocheck directives in retained mock sources. Restored undefined request and audit identifiers in owner-detail archived dashboard fixture using existing owner-detail request import and a capability-owned copy of the existing audit fixture. No server DTO, endpoint or permission invented. Compiler outcome remains unknown.
- Replaced two shared business status registry imports with capability-owned legacy status badges and one shared INR formatter import with capability-owned formatter. The existing display mapping, locale and currency precision were preserved rather than redesigned. Generic host Pagination and chart primitives remain.
- Added eight regression cases, including extraction interactions, archived fixture integrity, local status/formatting behavior and structural filename/suppression checks. Three new test source files; no runner executed.

## 3. Dependency findings

| Lexical resolved occurrence | Baseline | Candidate |
|---|---:|---:|
| Owning capability local | 571 | 593 |
| Role infrastructure origin | 88 | 88 |
| Outside-role host target | 49 | 46 |
| Capability to role infrastructure | 17 | 17 |
| Sibling capability route-config reference | 5 | 5 |
| Total | 730 | 749 |
| Unresolved repository import paths | 0 | 0 |
| Detected repository graph cycles | 0 | 0 |
| Preview harnesses with only owning repository closure | 26/26 | 26/26 |
| Aggregate owning harness closure files | 193 | 202 |

All five sibling edges originate in page.tsx and target existing URL configs (billing transactions to invoices/refunds; governance records to duplicates; login to dashboard; properties portfolio to onboarding). They are retained as routing compatibility, not independent business-layer coupling. Exact edges are in the ledger. Capability-to-role and role infrastructure edges are recorded, not presumed compliant in every semantic context.

Remaining host targets (11 distinct):
- `src/components/ui/LogoutModal.tsx`
- `src/components/ui/Pagination.tsx`
- `src/components/ui/ThemeToggle.tsx`
- `src/components/ui/charts/AreaChart.tsx`
- `src/components/ui/charts/BarChart.tsx`
- `src/components/ui/charts/DonutChart.tsx`
- `src/lib/storage/db.ts`
- `src/lib/storage/keys.ts`
- `src/lib/types/contract.ts`
- `src/lib/types/models.ts`
- `src/lib/utils/id.ts`

Host inbound audit: complete baseline and main path/SHA inventories compared (main `bd15096a36e02bb20152bee8239685d82102332f). 774 baseline non-role TS/JS paths; four different from main were read. next.config.ts preserves route compatibility; owner properties OwnerCreate and owner owners OwnerCreate retain imports of Superadmin plansApi and ownerRequestsApi respectively. They target unchanged API paths and require host scope to decouple. The other changed file was owner mess_food/page.tsx. Six additional host files inspected. None of the 26 canonical filename candidates exists at its old path on main. Default-branch code search returned no hits; that result is not reliable evidence of absence. Full host inbound content/AST traversal not performed. External consumers and computed references remain unverified.

## 4. Lexical gate results and limitations

- Full candidate source scan derived from exact current hashes: zero detected explicit-any, TS suppression, canonical filename, relative import, re-export, nonliteral dynamic import and applicable line ceiling candidates. Four browser storage references remain (authentication/session preference and tests); prior production containment unchanged. Not an AST/type-level analysis; unrecognized syntax and semantic weaknesses may remain. Two route-selector string fragments were excluded as false-positive package tokens. Actual lexical package bases were declared dependencies or Node builtins at baseline; package installation/runtime resolution not tested.
- 26/26 capabilities retain their physical route, query keys, harness and URL-config structures. No API configs changed; previous empty API mappings remain CONTRACT_MISSING. Standalone preview repository graph closure is established for literal imports only; standalone production build, independent package installation and ZIP execution are not proven. Generic framework/library dependencies are not counted as repository edges.
- Source coverage is complete for the specified lexical inspection, not every source-level semantic obligation. Remaining export-symbol conventions, component responsibilities, source-level duplicate semantics, alternate entrypoints, full dependency isolation and runtime route equivalence are not fully certified. Intentional capability-local WET copies are not candidates for shared business abstraction without evidence.
- No compiler, package install, build, lint, runner, runtime, CI dispatch or deployment executed. Git direct container access was unavailable; GitHub object reads, exact tree snapshots, hash checks and static JS scanning were used. Installed Next documentation unavailable; no framework API migration attempted.

## 5. Open findings / disposition

| Finding | Status |
|---|---|
| Verified lexical coverage of all baseline paths; moved-source mappings | VERIFIED_FIXED / VERIFIED_STATIC_EVIDENCE |
| Preview decomposition, naming and seven suppressions | VERIFIED_FIXED (source only) |
| Complete semantic architecture / strict type compliance | REPAIR_REQUIRED / NOT_VERIFIED |
| 46 host import occurrences, two known owner-role inbound business dependencies | OUTSIDE_SUPPLIED_SCOPE / REPAIR_REQUIRED |
| All 26 backend mappings, server auth and tenant authority, real DTOs, idempotency, mutation atomicity, query integration and MSW parity | CONTRACT_MISSING |
| Shared storage, root provider seed, generic login, tenant proxy and owner request behavior | OUTSIDE_SUPPLIED_SCOPE |
| Full UI, token, opacity, accessibility, locale catalog and provider compliance | REPAIR_REQUIRED (A2; provider/theme/package work host-blocked) |
| Compiler, lint, unit/E2E, standalone ZIP execution and production verification | DEFERRED_TO_HOST_RUNTIME |
| All five capability gates fully certified / release | 0/26 / FINAL_RELEASE_BLOCKED |

Previous findings and source-preservation decisions remain in force. A2 must proceed on the final A1 branch head after explicit approval, focusing on all applicable components and locale assets without inventing backend behavior or altering host configuration. A3 remains for independent functional/documentation/test-source closure. This batch does not establish full release eligibility.
