# Dashboard Overview — Semantic Theme Contract

Pinned host `src/app/globals.css` (blob 4a4efb06df806e36156949e16d1fa9a31bfe96b9) defines Tailwind v4 `@theme` aliases, light/dark CSS variable values. No new global CSS in this batch. Actual contrast, theme hydration and browser rendering unverified.

| Consumed class | Host variable | Use |
|---|---|---|
| bg-page | --bg-page | content/harness canvas, chart track |
| bg-card | --bg-card | sections, cards, inactive view |
| bg-input | --bg-input | selector, disabled actions |
| bg-primary | --primary | collected/occupancy chart bars |
| bg-primary-subtle | --primary-subtle | active view, retry |
| bg-warning | --warning | pending chart bars, text labels present |
| bg-skeleton-base | --skeleton-base | loading card and header shapes |
| text-primary-text | --text-primary | headings, card values, content |
| text-secondary | --text-secondary | descriptions, disabled/unavailable text |
| border-border | --border | sections, tables, controls |
| outline-border-focus | --border-focus | visible keyboard focus |

`stroke=currentColor`, `fill=none` for decorative empty icon; no color-only meaning. Native labels, text metrics and accessible headings supplement color. Chart width uses clamped percentages, no arbitrary pixel width. Standard spacing/radius: gap-2/3/4, p-2/3/4/6, rounded-md/lg, min-h-11 controls, h-12/h-28/min-h-64 skeletons. `motion-safe:animate-pulse` only. Responsive grid mobile one column, sm 2, xl 3/4; tables overflow locally with wrapping. No new z-index or modal layers. No raw palette classes or local theme overrides. The isolated ThemeProvider uses `dashboard-test-theme` UI preference only; canonical host ThemeProvider and next-intl remain unverified. Test both modes, all seven widths (320/375/425/768/1024/1440/1920), 200% zoom, long Hindi, WCAG AA contrast/focus, reduced motion, CLS <0.1; none certified. External preview must load pinned host CSS with Tailwind processing, not a guessed token palette. If future token required, update this contract with approved host change before use.
