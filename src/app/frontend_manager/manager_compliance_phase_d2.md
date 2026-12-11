# Manager compliance D.2 — completed CI evidence

## Audit pins and scope
Current audited commit 76979b3377072d2fe75a4a5fdf5c3e7138bc5295; branch gpt_manager_restructure_batchwise; push run 48785345868, attempt 1, job 149984139250. Baseline ed9eccfcf4159bf83b29f5b180ddd9584b899ef7; branch gpt_superadmin_review; run 48726346706, attempt 1, job 149784655337. Both runs and their only reported verify jobs completed with failure. Job metadata and complete returned logs retrieved (7743 and 6980 split lines respectively). [Current run](https://github.com/apanaTimeWeb/Pg-Management/actions/runs/48785345868), [baseline run](https://github.com/apanaTimeWeb/Pg-Management/actions/runs/48726346706). This report describes the audited commit, not a later documentation commit or a later CI run.

## Every job step
| Step | Baseline | Manager |
|---|---|---|
| Set up job | success | success |
| Checkout audited revision | success | success |
| Set up Node.js | success | success |
| Install locked dependencies | success | success |
| Type check | failure (exit 2) | failure (exit 2) |
| Lint | failure (exit 1) | failure (exit 1) |
| Targeted regression tests | Owner Staff/auth: 11 files, 74 tests passed | Manager: 3 files, 13 tests passed |
| Full Vitest suite | failure (exit 1) | failure (exit 1) |
| Production build | failure (exit 1) | failure (exit 1) |
| Check public production source maps | skipped | skipped |
| Dependency vulnerability scan | failure (exit 1) | failure (exit 1) |
| Post Set up Node.js | skipped | skipped |
| Post Checkout audited revision | success | success |
| Complete job | success | success |

Targeted tests differ by scope and are not a direct numerical comparison. Both installed 572 packages and audited 573. Both logs warn about Node.js 20 action deprecation / runner forcing Node.js 24 for checkout/setup actions; this is not a new application error.

## TypeScript diagnostics
Baseline 75 logged error lines, current 80. Compared diagnostic keys (file, line, column, TS code): all 75 baseline locations still occur, five added, none removed. Four unchanged Superadmin users-directory diagnostics differ only in ordering of union members in printed text; not counted as new errors. Current Manager has 6 logged errors vs 1 baseline. Existing TS2307 ManagerApi.ts(5,25) missing OwnerFood remains. New locations all in src/app/frontend_manager/manager_complaints/complaints_cases/hooks/useManagerComplaintsCases.ts:
- 27:5 TS2322 — unknown resolver type not assignable to Resolver.
- 53:56 TS2345 — typed submit callback not assignable to SubmitHandler<TFieldValues, void>.
- 66:101 TS2769 — Date overload mismatch.
- 66:102 TS2352 — ManagerComplaintData to Record<string, unknown> conversion.
- 66:147 TS2352 — same conversion category at second occurrence.

Provenance: original manager_complaints/manager_complaints_hooks/useManagerComplaints.ts blob fb52acdd06c3b81d166b04bff8a7681a0f7ccdae begins with // @ts-nocheck. The current renamed hook blob aeccef16145c83c039140af4575043279f756305 is identical to Batch 06 c3aa1d6c3329ab7e52bd7166842c4010c6ec4566. It starts with 'use client'; followed by the pre-existing @ts-nocheck. Direct comparison shows the implicated resolver, submit and sort expressions were already present in baseline. Likely explanation is the pragma no longer being effective after a statement; not a separately executed compiler experiment. These are newly surfaced diagnostics after Batch 06, not proof of new runtime logic defects. No source repair, pragma relocation or suppression performed. Strict typed remediation requires a separate batch.

## ESLint
Baseline 5 errors / 2933 warnings (2938 problems); current 5 errors / 3515 warnings (3520 problems). Parsed file-grouped diagnostic rows, matching both totals: Manager 0 errors / 470 -> 1052 warnings (+582); non-Manager 5 errors / 2463 warnings unchanged. All five error file/position/message records identical:
- OwnerStaffDirectoryCreate hook 33:89: access refs during render.
- SuperadminLoginAuthenticationGuard 28:481, Main 39:24, PreviewHarness 10:184: no-html-link-for-pages.
- SuperadminPlansSubscriptionsRenewalPreview 55:164: undefined JSX X.
Manager warning increases concentrated in no-unused-vars (185 -> 531, +346), import/order (79 -> 293, +214), ban-ts-comment (93 -> 122, +29). Other categories net -7. Counts are logged diagnostics, not unique root causes. No lint changes made.

## Tests
Manager targeted: finance fees 4/4, rooms management 5/5, finance expenses 4/4; total 3 files/13 tests passed.
Full baseline: 131 passed / 7 failed files (138); 475 passed / 7 failed individual tests (482).
Full current: 134 passed / 7 failed files (141); 488 passed / 7 failed individual tests (495).
Exact FAIL-heading multiset identical in both logs (10 headings: 3 suite failures and 7 named test failures):
- Playwright specs collected by Vitest: admin accommodation properties, admin dashboard overview, owner dashboard overview.
- SuperadminNavigationCapabilityCount: retains approved roots and target-range capability counts.
- SuperadminNavigationPhase2Structure: keeps all 26 candidates within source-count band with physical route, docs and preview artifacts.
- SuperadminFeatureFlagsControlsPreviewHarness: retains local switch state when navigating between preview panels.
- SuperadminOwnersDetailPreviewHarness: renders existing domain workspace without sibling business screen; native link without Next navigation context; named reset preview cancel/unavailable confirmation; unavailable internal note draft retained and cleared only explicitly.
No newly named failing tests/suites detected. The 3 suite failures are not independent Playwright browser results; no Playwright run occurred. Regression coverage limited to the actual tested cases; no whole-application equivalence claim.

## Build and security
Both builds report missing module @/app/frontend_owner/owner_lib/owner_api/OwnerFood. Baseline defect independently confirmed. Build failure can prevent discovery of further build defects. Source-map check skipped in both. Both audit logs report 21 vulnerabilities (9 moderate, 10 high, 2 critical); high-level gate fails. The 50 advisory-bearing log rows are identical in sequence/content in both reports; not 50 unique advisories. This is dependency audit evidence, not complete application security certification. No dependency or security repair.

## Disposition
Manager targeted tests PASS; current project typecheck, lint, full test, production build, dependency audit FAIL; source maps SKIPPED; dedicated Playwright, secret scan, full architectural portability/consumer closure NOT_VERIFIED. Newly surfaced complaints diagnostics and increased Manager lint warnings require attention before full certification. Baseline failures not repaired. This commit adds only this evidence report, preserving all code, workflows, dependencies, tests and lockfiles. The dedicated push workflow will trigger on the documentation commit as configured; its outcome is separate and must not be inferred from the audited run.
