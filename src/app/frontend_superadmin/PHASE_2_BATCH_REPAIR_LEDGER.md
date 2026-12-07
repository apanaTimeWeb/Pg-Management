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


## Batch 3 — remaining filename normalization, delivered 2026-12-07

Baseline: `3c6639739e1f6a70ec2c0e014c0e138dc18698ac`. Source checkpoint: `d6f649e103396cc1161176e6738c5382732eb00c` (tree `3887a431c722bbbb019eb883816d22a527ffcb3b`). Main read at `bd15096a36e02bb20152bee8239685d82102332f`; no main write. Runtime checks remain explicitly excluded by user. No new workflow, build, install, lint, compiler, browser, deployment or test execution.

| Sub-batch | Work | Corrected filenames | Commit |
|---|---|---:|---|
| 3a | audit logs components, types, hook | 6 | ab4fc995393281e36377d325824ce960cb36b2a3 |
| 3b | dashboard components, type, hook, constants | 7 | 8b1b541376ae68b7b4ffc9fec8461d64ca93ebd4 |
| 3c | plan/subscription components, types, hooks | 8 | e50653c5480d5946ceebdf5069e1b353b379628c |
| 3d | settings components, types, hooks | 7 | da5e3c6887114d50f470780bedc1fdd2123d95c7 |
| 3e | helpdesk components, types, hooks, constants | 8 | d2e003608e5c32c846ebdb44d5a5fa7de153c18c |
| 3f | owners directory components, types, hook, constants | 6 | e8d3bc557ed7cb600edb5f41f5796769cb730716 |
| 3g | properties portfolio main | 1 | 1d0886ee08ca4ade554edbdfff47e2200e33d3ed |
| 3h | login guard component and role layout reference | 1 | e93b8ae0e1f01995164217a58fa32139e8855f27 |
| 3i | login API adapter and session/guard utilities | 3 | 8ed16c4d2a4623b1341ff73ed81dba6d0b5c9627 |
| 3j | audit API adapter | 1 | ca881d1d4099c23cb4589d07fb2d847e07343d74 |
| 3k | dashboard API adapter | 1 | aef71ae3ab318bfb8493977d937ac3a7901d31ce |
| 3l | plans API adapter and existing Owner consumer import | 1 | 99ef1afa73123d3d837bf1a612adb50e29df423d |
| 3m | owners API adapter and existing Owner consumer import | 1 | 4ef68a0a77e88a4472d5a43f790778f3e87c2dfe |
| 3n | properties pricing adapter | 1 | 519c845382214d8d94951a7495c965eac748c8f5 |
| 3o | settings API adapter | 1 | f1d7007618a330505877a8d2eb955cefba1e452d |
| 3p | helpdesk API adapter | 1 | d6f649e103396cc1161176e6738c5382732eb00c |
| **Total** | **Eight capabilities** | **54** | |

### Measured static verification

- Non-truncated recursive source trees compared: 54 old paths removed, 54 canonical paths added, 29 other paths modified (75 added/modified TypeScript or TSX paths, plus eight feature-map docs). These are path/identifier normalizations, not 54 feature deletions. Ten renamed files had identical blob SHAs. No application workflow or data behavior rewrite was intended or verified.
- All 75 changed TypeScript/TSX paths read back from exact source commit in batches of 14/14/14/14/14/5. 161 literal absolute import occurrences resolved against case-sensitive physical paths; zero missing and zero literal relative occurrences in this scan. Ten cross-boundary import occurrences were observed: two existing cross-role Owner adapter consumers; seven existing role-layout host imports (including repeated type/value imports), and one existing route-host property onboarding configuration import. No new business dependency created by naming edits. This is not compiler symbol validation, dynamic-import coverage, or exhaustive dependency firewall certification.
- Two outside-Superadmin files modified solely to maintain existing import paths: `src/app/frontend_owner/owner_lib/owner_api/owners/OwnerCreate.ts` and `src/app/frontend_owner/owner_lib/owner_api/owner_properties/OwnerCreate.ts`. Existing cross-role business dependencies are still violations requiring an approved architecture resolution; their behavior was not changed.
- Ten candidate public/Owner/Login consumers were read; two known direct imports above were found and updated. Eleven targeted navigation, profile, owner-detail and root configuration sources checked after renames; no matching old identifiers in that targeted scan. Repository code-search returned an incomplete empty result; no claim of exhaustive inbound reference coverage across all unchanged files. Unchanged/dynamic consumers may still require additional static review.
- Business filename candidate scan repeated with the same prefix pattern on all 26 capability folders: 83 original candidates → 29 repaired in Batches 1–2 → 54 repaired in Batch 3 → **0 remaining candidates under this exact prefix check**. All 26 capabilities retain 5–14 business files, physical routes, exact URL config names, documentation trios, and preview harnesses. 43 role-wide test files remain. Only four canonical host-stub artifacts exist.
- All eight legacy API adapters now follow `superadmin_{capability}.api.ts` filename convention. Their existing exports and implementation logic are retained; these are legacy client adapters, not new or verified backend APIs. Auth utility path corrections do not establish server authentication.
- No full naming/identifier/type-convention audit claimed beyond the measured filename prefix check. No full interaction, token, accessibility, MSW or portability acceptance.

### Current disposition and next batch

Batch 3 naming implementation and changed-path static checks delivered. Batches 1–3 complete within their stated work scope. Batch 4: host dependency isolation and evidence-backed standalone contracts (22 canonical host-stub artifacts missing; four present not complete proof). Batch 5: remaining static architecture, UI/UX, strictness, source qualification and security/contract findings. Batch 6: final cumulative static audit. G2/G4/G5, legacy browser storage and real server authorization remain unresolved. Do not fabricate contracts or assert full Phase 2 acceptance. Runtime remains deferred by explicit user scope.
