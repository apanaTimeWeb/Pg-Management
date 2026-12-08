# Accommodation Properties — Semantic Theme Contract

Host `src/app/globals.css`, Git blob `4a4efb06df806e36156949e16d1fa9a31bfe96b9`, reopened at B13 head. Tailwind v4 @theme aliases verified. No theme overrides or added host CSS. Actual light/dark contrast and responsive/zoom unverified.

| Consumed semantic class | Host CSS variable | Purpose |
|---|---|---|
| bg-page | --bg-page | KPIs, estimate and preview canvas |
| bg-card | --bg-card | directory/detail/forms/empty state |
| bg-input | --bg-input | fields, inactive buttons, fixture selects |
| bg-primary | --primary | occupancy bar |
| bg-primary-subtle | --primary-subtle | active step, occupancy track |
| bg-skeleton-base | --skeleton-base | skeleton placeholders |
| text-primary-text | --text-primary | content, labels |
| text-secondary | --text-secondary | guidance, missing data and masked display |
| text-danger | --danger | validation feedback |
| border-border | --border | card/field borders |
| outline-border-focus | --border-focus | focus-visible outline |

Standard Tailwind spacing, radius, text scale; min-h-64, h-24 skeleton, min-h-10 controls. Dynamic progress width from validated 0–100 metric; no raw palette classes or hardcoded colors in new harness. Native inputs may rely on host/default focus styles; contrast, explicit semantic on-color pairs and 44px targets remain review obligations. `motion-safe:animate-pulse` for skeleton. Responsive grids and flex-wrap; no proof of no overflow. Test-only ThemeProvider uses `properties-test-theme`, forced light/dark, no business persistence; not host theme integration. Test 320/375/425/768/1024/1440/1920, Hindi/English, 200% zoom, keyboard focus, reduced motion and WCAG AA, CLS <0.1; E2E width/locale/theme assertions authored, not executed. No new z-index or overlays. Retain nullable dash and text labels, avoid color-only meaning. Host locale, semantic palette validation and performance remain open.
