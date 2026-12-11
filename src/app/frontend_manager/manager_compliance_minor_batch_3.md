# Minor defect remediation — Batch 3 of 5

Parent 4c8d63da143431f1ae9edd360b585fc5702d6506. Scope: academic and financial UI within Students, Admissions, Dashboard, Finance and Rooms. Baseline CI 48824129842 compared to candidate 48823383578: 74 external TypeScript diagnostics, 42 Manager tests passed, 517 full tests passed/7 failed; exact seven test and three E2E failure identities match; global lint missing React plugin, build typecheck failure, 20 vulnerabilities. Artifacts 16542178573 (SHA-256 dd5c095d803c988704c161e82fc93a6aaa1b8db0e776f897d35e511e04c10b94) and 16540409645 (SHA-256 e0bbf2490c710434844d2898b5cd25281ed29404cc799142df18582e3f557d47) opened and independently inspected. Both complete prompt blobs retrieved and relevant theme/accessibility/geometry sections applied; no exhaustive manual rule-by-rule certification.

## Actual theme evidence

Globals blob 4a4efb06df806e36156949e16d1fa9a31bfe96b9, Manager theme ba0ad7e08734db330000aa01b6fc173ab2fc89e7, Tailwind config and all four tracked CSS files inspected. Global @theme defines semantic colors and radius-sm/md/lg/xl/full; Manager layout imports manager-theme and applies manager-portal/manager-theme. Manager and global light/dark palettes diverge from the canonical prompt palette. No shared theme edits or undefined token creation.

| Actual Manager light-mode foreground/background pair | Contrast | 4.5:1 normal text |
|---|---:|---|
| success #16A34A on #F0FDF4 | 3.15:1 | FAIL |
| warning #D97706 on #FFFBEB | 3.07:1 | FAIL |
| danger #DC2626 on #FEF2F2 | 4.41:1 | FAIL |
| info #0284C7 on #F0F9FF | 3.84:1 | FAIL |

Because several actual semantic status pairs have insufficient contrast, raw status palettes, intentional white foregrounds, fixed white agreement content, mixed overlays and ambiguous states were not indiscriminately replaced. The old flag classifier counts white foregrounds too; residual candidates are not automatically violations. Full WCAG/browser verification is not established.

## Inventory and bounded changes

| Domain | Previously flagged inspected | Scoped TSX changes (incl tests) |
|---|---:|---:|
| Admissions | 9 | 6 |
| Dashboard | 13 | 7 |
| Finance | 14 | 8 |
| Rooms | 11 | 5 |
| Students | 28 | 23 |
| Total | 75 | 49 |

Additionally inspected and corrected the unflagged personal Check-in form. 47 UI TSX files, one existing test file, one new test file. Direct exact token normalization: existing CSS variable bridges, radius utilities and previously undefined theme-primary aliases (not present in tracked CSS or Tailwind config); literal visible adjacent form labels supply accessible names. Semantic neutral surface/focus tokens on selected dialogs and directory. No blanket status palette replacement. Six original classifier files no longer match; 69 residual files have at least one match. These are heuristic source counts, not a visual compliance percentage.

- Student Directory: visible profile button calls existing callback once, independent nested keyboard behavior, Enter/Space parity for clickable row and column header scope. Rooms detail link has accessible name. Check-in demo tabs/selection expose pressed state and keyboard interaction, with mobile content height/overflow adjustments; inactive wizard remains inactive.
- Finance payment, Rooms transfer and document preview dialogs receive viewport-bounded scrolling/flexible actions and accessible names; no amount, confirmation, transfer, verification or storage handler altered. Document preview close named. No focus-trap or browser WCAG certification.
- Added three component tests (two directory interactions, one Check-in form field-name test).
- Only UI TSX/test changes; no API, financial calculation, storage, credential, routes, shared config or unrelated domain modifications. No suppression introduced. All 97 route-file paths retained.

## Verification gate

Candidate-generation workflow submission was unavailable (initial syntax error, subsequent tool rejection). Direct GitHub staging was used instead. Pre-publish tree and diff reviewed; compiler/test evidence for this revision must come from the existing target-branch CI, not the prior run. Do not report new tests passed until actual run is inspected. Browser screenshots/viewport, full contrast, theme divergence, business firewall, backend authorization and external repository failures remain tracked. Next Batch 4 remaining UI domains; Batch 5 lint and final regression/remaining UI blockers.
