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
