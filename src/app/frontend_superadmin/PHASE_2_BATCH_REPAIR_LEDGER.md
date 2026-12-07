# Phase 2 bounded static repair batches

**Status: BATCHES_1_AND_2_DELIVERED / PHASE_2_SOURCE_REPAIR_REQUIRED.**

User directed static verification only and smaller bounded batches. No new runtime workflow, build, lint, type check, install, Vitest, deployment, or browser execution requested or initiated. Historical results are not re-used as verification of renamed code.

Baseline: `e4e006fb04e4395551d1a8a30285b84db1ac66c1`.
Source checkpoint: `e1881fdcc95caad372a88105dc23ee9d8533a36e` (tree `fa9b5175379cbebc03b5c1c02320b7ae82c51688`).
Main read at `bd15096a36e02bb20152bee8239685d82102332f`; no main write. All source changes in Superadmin.

## Completed batches

| Batch | Capability | Corrected business filenames | Commit |
|---|---|---:|---|
| 1a | backups_recovery | 1 | 59198b5f027ba6158a0d6d7ecba3fec85de73b57 |
| 1b | communication_announcements | 1 | a88e1fe7f95101d8eab80ad497e903c2fd29fda4 |
| 1c | infrastructure_health | 1 | 1baab171a069d03d3f0b140dee4fba9c684bb72b |
| 1d | data_governance_records | 1 | 0c6d28f0c9cdc5489a86410945726fb1d92645eb |
| 1e | billing_transactions | 1 | c11873f3a861ab1e8635fec4fc60e3225d3560b4 |
| 1f | profile_account | 1 | 8780a63f94b86be1e8448a066b9c38f4a32bf8de |
| 1g | users_directory | 1 | c2823289fdf8e1c704db6c71fb0564cb7d2e1986 |
| 2a | master_data_catalog | 3 | 83a882fb9a3594d3cf551223c0fe948870e03c41 |
| 2b | feature_flags_controls | 6 | e122a4f750b141f8ddf96efd1283b4ead65e4e81 |
| 2c | owners_detail | 5 | 0358136706ce81f10cc24b5c98882d3d9bb03fe1 |
| 2d | analytics_reports | 8 | e1881fdcc95caad372a88105dc23ee9d8533a36e |
| Total | 11 capabilities | 29 | |

Source edits were identifier/path normalization and exact local reference replacements; source behavior was not rewritten. Existing feature-map path references updated. Historical root audit snapshots retain historical paths intentionally.

## Static checks

- Read 174 local capability files during rename sweeps, including source, tests and docs. All matching local references updated; scanned docs with no matches unchanged.
- Non-truncated Git trees: 29 removed old paths matched by 29 added canonical paths, 32 other paths modified. These are source renames, not 29 feature removals. All changes inside Superadmin. No changes to main, no API adapter renames in these batches.
- Read back all 50 added/modified TypeScript/TSX files at the exact source checkpoint in batches of 14/14/14/8; 99 literal absolute import occurrences resolved against physical case-sensitive paths, zero missing and zero relative import occurrences in the limited scan. Three cross-capability references are existing route-host configuration imports (billing invoice/refund destinations and duplicate review destination); no new sibling business import found among inspected files.
- 26 capabilities remain within 5–14 business files. Legacy filename candidates reduced from 83 to 54 under the same prefix-pattern rule. No full-repository inbound reference proof: the default-branch code-search connector returned no results, which is not proof of absence. Dynamic imports and unchanged outside-capability consumers not comprehensively scanned; no compiler/runtime claim.
- The failed initial large Feature Flags request left the branch unchanged; subsequent smaller request committed successfully.

## Pending bounded work

| Remaining naming group | Count |
|---|---:|
| audit_logs | 7 |
| dashboard_overview | 8 |
| login_authentication | 4 |
| owners_directory | 7 |
| plans_subscriptions | 9 |
| properties_portfolio | 2 |
| settings_configuration | 8 |
| tickets_helpdesk | 9 |
| Total | 54 |

Batch 3: remaining naming repairs; explicitly trace API and auth utility consumers, including known Owner consumers and role layout, before moving their paths. No speculative cross-role contract rewrite. Batch 4: module isolation and actual host contracts (22 missing canonical host-stub artifacts; no empty placeholders). Batch 5: source-level architecture/UI/UX repair and remaining qualification, strictness, accessibility, token and duplicate-workflow findings. Batch 6: cumulative static re-audit with explicit evidence and contract gaps. These are remaining work, not claims of completion.

The user excluded runtime checks from acceptance for this handoff. Backend contracts, server authorization, tenant isolation and full standalone mockability remain unresolved; no fabricated endpoint or production-ready declaration.
