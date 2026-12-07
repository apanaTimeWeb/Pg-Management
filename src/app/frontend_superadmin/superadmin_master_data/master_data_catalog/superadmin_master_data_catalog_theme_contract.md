# Master data — Theme contract

Status: NOT_VERIFIED. Consume semantic Tailwind v4 tokens from the global UI/UX design. Existing source is preserved; raw colors, gradients, inline styles, opacity modifiers and legacy token names need a specific mechanical audit. Do not claim exact consumed tokens or WCAG compliance without source proof. Feature-local business status meanings must remain inside this capability.


## Phase 4 Batch 2 — inspected entry-surface inventory

Source: `SuperadminMasterDataCatalogMain.tsx` at `fbbee84f639535d1fb6a86fe07276601b129d848` (blob `879c3bfcd94576d5a1a3f16c50ad5ff0092c9d35`). Static literal utilities mapped to existing host colors: `bg-bg-page`, `bg-card`, `bg-danger-bg`, `bg-overlay`, `bg-primary-subtle`, `bg-success-bg`, `bg-warning-bg`, `border-border`, `divide-border`, `ring-border-focus`, `text-danger`, `text-success`, `text-text-primary`, `text-text-secondary`, `text-warning`. Observed radius/shadow/motion utilities: `duration-xslow`, `rounded`, `rounded-2xl`, `rounded-3xl`, `rounded-full`, `rounded-lg`, `rounded-xl`, `shadow-lg`, `shadow-sm`. This is an exact lexical inventory of the inspected entry file, not the full module tree or dynamically assembled class names. The original canonical foreground/status/focus tokens and chart/radius/typography mappings require host reconciliation; do not equate available host aliases with full design compliance. Initial co-located en/hi catalog entries prepared; next-intl runtime absent. All live operations remain subject to verified contracts; no visual/WCAG certification or runtime test.
