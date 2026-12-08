# Owner Dashboard Overview — Theme contract

Source: `src/app/globals.css` blob `4a4efb06df806e36156949e16d1fa9a31bfe96b9`, reopened at parent `f4598c1`. These aliases are actually consumed by PF-003/004 JSX and existing error/loading. No new styling code in PF-005; no new palette.

| Alias | CSS variable | Actual use |
|---|---|---|
| page | --bg-page | Panels, track, activity rows |
| card | --bg-card | Cards and panels |
| primary | --primary | Existing headings, icons, focus ring, spinner |
| primary-text | --text-primary | Executive text, profit and state surfaces |
| secondary | --text-secondary | Supporting labels |
| primary-subtle | --primary-subtle | CTA and icon backgrounds |
| border | --border | Card/row borders |
| border-focus | --border-focus | Focus and hover outlines |
| skeleton-base | --skeleton-base | Existing loading skeleton |
| success | --success | Occupancy/profit indicators |
| success-bg | --success-bg | Positive status/card surfaces |
| warning | --warning | Warning status/icons |
| warning-bg | --warning-bg | Pending alerts |
| danger | --danger | Dues/issues/negative profit |
| danger-bg | --danger-bg | Error/negative surfaces |
| info | --info | Informational indicators |
| info-bg | --info-bg | Info alerts/icon surfaces |
| purple-bg | --purple-bg | Executive bed icon surface |

Transparent spinner border is a CSS utility, not raw palette. No new hardcoded color or semantic opacity modifier. Existing operational chart config in `useOwnerDashboardOverviewData.ts` retains raw hex/RGBA and dark mode, gradient and opacity from legacy ApexCharts. Those remain unresolved architecture/theme violations, not verified chart themes. Existing text-primary on surfaces and status foreground/background pairings need actual contrast and correct token review (no verified text-on-* aliases asserted). Real chart tooltips, label visibility, textual chart alternative, focus, reduced motion, light/dark, 320/768/1280 and full seven viewport/200% zoom checks pending. No WCAG/CLS/visual parity certification. Do not introduce arbitrary colors or remove charts to satisfy static scan; convert actual chart styling using verified host tokens when that source path is authorized. EN/HI catalogs prepared; actual long-string layout not tested.
