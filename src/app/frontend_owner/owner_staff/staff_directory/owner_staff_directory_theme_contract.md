# Owner Staff Directory — Observed theme contract (S07E)

Source inventory: all 16 baseline components, extracted sample components, canonical copies of loading/error and parent domain shell; globals.css token definitions inspected. This is a usage contract, not design-token compliance or visual QA.

| Consumed class/token family | Host CSS variable |
|---|---|
| text-primary, bg-primary, border-primary, accent-[var(--primary)] | --primary (text-primary is current legacy usage; text readability not verified) |
| bg-primary-hover, bg-primary-subtle, border-primary-subtle | --primary-hover, --primary-subtle |
| text-secondary | --text-secondary |
| text-text-primary, text-[var(--text-disabled)] | --text-primary, --text-disabled |
| bg-card, border-bg-card | --bg-card |
| bg-page, bg-input | --bg-page, --bg-input |
| bg-[var(--bg-overlay)] | --bg-overlay |
| border-border, divide-border, focus-visible:outline-border-focus | --border, --border-focus |
| text-success, bg-success, border-success | --success |
| text-danger, border-danger, bg-danger-bg | --danger, --danger-bg |

Existing noncompliant classes (not newly introduced): raw hex #F5A623/#1A3A5C/#122a42, rgba(99,102,241,0.02/0.05/0.1) and rgba(16,185,129,0.1), raw orange/blue/teal/green/yellow/gray/black/white colors, semantic opacity variants border-border/50, bg-page/30/50, border-primary/20, bg-primary/5 and raw opacity modifiers. Existing arbitrary text sizes, shadows, variable brackets, animation and focus issues require dedicated repair. Sample extraction preserves these classes; restored boundary sources preserve their original class lists. No new color values or tokens. Light/dark contrast, keyboard/focus/reduced motion, CLS and seven viewport checks NOT_VERIFIED. Use host semantic aliases only after validating expected visual behavior.

S07F follow-up: credential header now uses bg-primary-subtle instead of raw rgba; success icon uses bg-success-bg (--success-bg) instead of raw rgba. Visibility toggle uses existing text-secondary/text-primary; no new color values. Full theme, accessibility and browser verification remain open.



## RBG-S07I — Bounded semantic UI repair
Verified host bridges in `src/app/globals.css` (both light/dark definitions) and `tailwind.config.ts`: primary, primary-subtle, page, card, input, overlay, border, border-focus, text-primary (brand; NOT foreground), text-text-primary (foreground), text-secondary, success/success-bg, warning/warning-bg, danger/danger-bg, info/info-bg, skeleton-base. Use text-text-primary for normal content, status text on semantic status backgrounds, focus-visible border-focus, and motion-safe animations/transitions. No new global CSS variable or custom palette added. Primary actions touched here use primary-subtle with primary border and foreground; host does not define an explicit on-primary alias. Existing credential screens and untouched branches panel/boundaries retain legacy theme usage; complete theme normalization is NOT_VERIFIED.

| Surface | S07I scope |
|---|---|
| Sample list/modal | Removed raw hex, RGB/opacity palette and hover-only action visibility; semantic surfaces/status; native dialog with labelled controls and backdrop overlay |
| Team | Semantic role cards; masked phone; responsive stacked selects, wrap/min-width; skeleton/status |
| Staff details | Semantic profile, employment and permission surfaces; wrapping; nullable displays and textual permission status; loading/status |
| Create | Four form panels: semantic headers/foreground, radio grouping, labels, responsive role grid; no credential workflow changes |

No CSS visual render, computed contrast, WCAG certification, actual keyboard/focus test, breakpoint screenshots or CLS measurement performed. Host secondary/status contrast, global focus, arbitrary sizing, touch targets, shared Pagination styling, native dialog browser behavior and full responsive audit remain open. S07I is source-level repair, not a complete theme pass.

### S07L
DetailsBranches, loading/error and remaining credential UI use existing semantic foreground, primary-subtle, border, skeleton-base tokens. Branch fallback is en dash; retry is labelled and loading uses motion-safe skeleton. Scan of 18 leaf UI components found no raw palette matches; arbitrary sizing, actual contrast, shared Pagination, modal and seven viewport checks remain open. No new token added; no visual certification.
