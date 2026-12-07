# Remaining-Work Closure A2 — Superadmin UI/UX, accessibility and localization

**Disposition: BOUNDED_STATIC_CHECKPOINT_DELIVERED / REPAIR_REQUIRED / FINAL_RELEASE_BLOCKED.** This is a source-repair checkpoint, not a claim of exhaustive semantic compliance, runtime correctness, or a release approval.

## 1. Authority, scope and methodology

- Repository: `apanaTimeWeb/Pg-Management`; branch: `gpt_superadmin_review`.
- Approved starting commit: `eb141ce775069bedb0b5aa5c12b3ac0beac462b1`; baseline tree: `88f44357c8c5d01d02b2387687bb549a20c69de8`.
- Original supplied prompts recovered as exact Library bytes: `WEB_FRONTEND_ARCHITECTURE_AND_DEVELOPMENT_RULES_V1.md` (SHA-256 `2a586f4655ed68451157254d9c5bfde7350d79e35a27522acb645de578b0469a`), `WEB_FRONTEND_UI_UX_DESIGN.md` (SHA-256 `5d74427848daa9c27d6412c18d633e3cc14d53d5f0f5d786d4f8c3326ef4b758`). Relevant UI, token, accessibility, component and localization rules reviewed; no claim of a clause-by-clause semantic adjudication.
- Read `PHASE_4_FINAL_CUMULATIVE_COMPLIANCE_REPORT.md`, `CLOSURE_A1_ARCHITECTURE_REPORT.md` and `CLOSURE_A1_SOURCE_COVERAGE.tsv` at the approved baseline. Reconciled all 609 A1 candidate source paths and hashes with the A2 baseline without discrepancy.
- Inspected host CSS token mappings, package manifest and applicable agent instructions read-only. No changes to host files, other roles, external contracts or package dependencies.
- Used immutable, non-truncated Git trees, source blob reads, bounded lexical transformations, targeted contextual inspection and independent Git blob hash calculation. No app execution, builds, compilers, lint, dependency installation or runtime tests. Installed Next.js documentation was unavailable; no framework migration or new framework API dependency introduced.

## 2. Physical source coverage

| Scope | Result |
|---|---:|
| Capabilities included | 26/26 |
| Baseline role files | 822 |
| Baseline TS/TSX source files | 609 |
| Non-test TSX entry, descendant, archived, route host and preview harness files inspected in two bounded sweeps | 279/279 |
| Capability error surfaces covered | 26/26 |
| English/Hindi catalog files read and updated | 52/52 |
| Additional targeted TS utility read | 1 |
| Other baseline TS/TSX files retained as inventory-only for A2 (including tests, declarations and non-UI source) | 329 |
| Existing TSX files changed | 196 |
| New capability-local TSX file | 1 |
| Existing TS utility changed | 1 |
| Catalog files changed | 52 |
| Source and catalog changes total | 250 |
| Baseline files removed | 0 |
| Out-of-scope files changed | 0 |
| Baseline source + catalog + new source coverage ledger rows | 662 |

The first sweep recorded 331 physical reads (279 UI + 52 catalogs), with exact-ref blob identity for the initial subset and independent Git blob hash calculation for the remainder. The second sweep independently hash-read all 279 first-pass UI blobs. Final candidate blob hashes were reconciled against expected second-pass, targeted-repair and catalog hashes, including the new component. This proves the bounded source processing and exact staged content, not semantic correctness of every JSX expression.

## 3. Source repairs

- Semantic classes: normalized verified host surface/text aliases, removed identified slash-opacity variants of semantic backgrounds, replaced unsupported theme-primary and warning foreground aliases in the observed contexts, and converted recognized CSS-variable radius fallbacks to supported radius tokens. Preserved the host palette rather than inventing a new palette. For contrast pairs without canonical on-color mappings, used supported subtle/neutral backgrounds and readable foregrounds where context permitted. The host does not provide the complete required token contract.
- Controls: explicit focus-visible ring/offset using existing host border-focus/page colors; converted existing 44px-intended min-h/min-w utilities to explicit 44px where matched (host root font size is 14px); named eligible icon-only controls from existing titles and marked matching decorative icons hidden; improved matched hover-only row actions for touch and keyboard.
- Layout/table: wrapped archived toolbars and selected dialog footers, preserved horizontally scrollable archive tabs, added scope=col to matched simple header rows, and guarded identified unguarded transitions/animations. This is not a complete viewport or screen-reader certification.
- All 26 capability error views retain their existing retry and error disclosure behavior, with explicit retry target dimensions and focus treatment.
- Owner-detail password-reset demonstration: extracted a capability-local native dialog with accessible title/description, cancel-first focus, Escape handling, focus restoration, scroll-limited sizing, wrapped actions and no credential entry. The original handlers and demonstration-only message remain; no password reset or service contract was enabled.
- Owner-directory create preview: associated existing labels with unique input IDs, supplied name/tel/email autocomplete, mobile phone keyboard and current-step semantics with wrapping. The unavailable next step remains unavailable.
- Role navigation: 44px controls, visible keyboard focus, decorative icon treatment, header stacking, explicit mobile drawer focus restoration and logical drawer positioning.
- Formatting: explicitly selected en-IN fallback for seven identified UI formatting contexts; preserved lakh display and two decimal places, and made the existing owner-directory INR formatter accept an optional locale while keeping its previous default and precision. No new data units, timezone or backend formats invented.

First-pass recorded operation counts (counts can overlap): 469 focus, 76 icon names, 89 decorative icon treatments, 55 target sizing, 47 table header scope, 491 class-token matches, 13 semantic-opacity matches, 16 archive-wrap, 4 archive-tab, 2 touch-action, 3 footer-wrap and 1 motion-guard operation. The 26 error view repairs are separate. Second-pass counts: 289 semantic-opacity, 167 readable-text, 78 radius-token, 54 missing-host-alias, 38 legacy-surface-alias, 13 legacy-text-alias and 20 contrast-pair operations. The 23 targeted repair records include the new dialog and formatter utility.

## 4. Localization

All 26 capability namespace pairs now have matching English/Hindi key sets, preserved pre-existing keys, error titles and recovery strings, and a bounded set of catalog entries grounded in observed source literals. The final 52 files contain 593 paired namespace keys in total (1,186 language-specific entries). Added 506 pairs in the final catalog augmentation, in addition to the initial recovery-string stage. Catalog parity and JSON parsing were checked, and candidate hashes reconciled. Catalog entries are preparation, **not evidence of translation wiring**. Exact literal matching is not a complete user-visible-string inventory; some labels may be reused in different contexts. Existing legacy role i18n is retained. No cross-capability provider dependency or fake next-intl implementation added.

## 5. Static verification and preservation

- All 609 A1 candidate source hashes match the approved baseline; 279 UI hashes and all 52 catalog hashes reconcile through the staged repairs; targeted new/changed source hashes reconcile.
- Verified non-truncated full tree comparisons: no baseline file deletion or modification outside `src/app/frontend_superadmin/**`.
- 18 route page sources received presentation-only changes. Compared their baseline and candidate contents directly; changes were limited to class styling for the observed pages. No route paths, destination expressions, query/view selection, route configuration, API, service or contract files changed.
- Existing demonstration boundaries, unavailable actions and absence of live service authorization remain. No new cross-capability business imports; the new component is imported within its own capability.
- Prior A1 and Phase 4 reports remain unchanged. A2 does not override previously unresolved architecture, authorization, API, workflow, test, or host integration findings.
- Static lexical checks are not a parser, typecheck, visual contrast calculation, interaction test, assistive technology test, or exhaustive dependency audit. No test execution or CI result is represented as passing.

## 6. Unresolved findings and release blockers

| Finding | Disposition |
|---|---|
| Required host theme contract incomplete (canonical foreground/on-status, focus, overlay/backdrop, chart, surface-hover, touch, and transition-duration mappings); global root font sizing and stylesheet policies | HOST_SCOPE_BLOCKED; retain supported existing mappings; explicit 44px fallback |
| next-intl absent from package manifest; host localization provider/locale propagation absent | HOST_SCOPE_BLOCKED; paired catalogs only, no dependency installation or provider replacement |
| Residual arbitrary variable class expressions flagged in 15 UI source files during the second sweep (see token ledger; owner modal fallback subsequently removed) | REPAIR_REQUIRED; inspect remaining context and host contracts rather than silently substitute |
| Literal copy outside recognized dictionary, dynamic/conditional strings, non-UI label generation, locale-sensitive date/time/currency rendering, translation context and linguistic QA | REPAIR_REQUIRED; en-IN is a bounded fallback, not actual active-locale propagation |
| Other form associations/error and required semantics, keyboard interaction, custom controls, table captions/headers, responsive behavior, dynamic class branches, motion and visual contrast | REPAIR_REQUIRED; lexical matches and targeted fixes do not establish exhaustive compliance |
| 329 inventory-only baseline source files in this A2 checkpoint | NOT_A2_CONTENT_REVIEWED; A1 physical evidence retained; further applicable source review needed |
| Host Next documentation, compiler, build, lint, browser, visual and accessibility tests | NOT_RUN / OUT_OF_SCOPE |
| All prior backend/API contracts, auth/tenant enforcement, operational workflows, integration and test closure | RETAINED_BLOCKERS; do not fabricate |

Phase 4 release gates remain not fully satisfied; no capability is certified as release-ready solely by this batch. A3 is authorized only through a new approval. It should address remaining source-backed functional, documentation and test-source closure and explicitly retain all A1/A2/Phase 4 blockers; no runtime testing under the current instructions.

## 7. Evidence files

- `CLOSURE_A2_SOURCE_COVERAGE.tsv`: consolidated baseline/candidate source and catalog inventory, evidence classification, both sweep operations and targeted changes (662 rows). Inventory-only entries explicitly do not assert A2 content review.
- `CLOSURE_A2_TOKEN_COVERAGE.tsv`: independently hash-read first-pass UI sources and second-pass repair/flag evidence (279 rows); flags are pre-targeted-repair evidence, not all final residuals.
- `CLOSURE_A2_TARGETED_REPAIRS.tsv`: exact prior/expected hashes and contextual repair records (23 rows).
- `CLOSURE_A2_CATALOG_COVERAGE.tsv`: exact prior/expected catalog hashes, key counts and added key identifiers (52 rows).

Verified source-and-ledger tree before this report: `55e394af6b14ddb1406158a6c315683209ea0dbf`. Final branch publication must use the approved starting commit as the parent and expected branch head, with no force update.
