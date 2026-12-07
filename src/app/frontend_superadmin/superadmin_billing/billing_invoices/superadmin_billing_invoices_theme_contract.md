# Theme contract
Source JSX preserved from existing billing UI. Existing raw colors, opacity and token mismatches remain recorded as NOT_VERIFIED. New shell uses semantic host tokens. WCAG and canonical Gold palette require dedicated review.


## Phase 3 Batch 4 token repair

List/detail use existing host tokens `bg-card`, `bg-bg-page`, `bg-primary-subtle`, `bg-info-bg`, `bg-success-bg`, `bg-warning-bg`, `bg-danger-bg`, `text-text-primary`, `text-text-secondary`/`text-secondary`, `text-info`, `text-success`, `text-warning`, `text-danger`, `border-border`, `border-border-focus`. No raw white/gray palette classes or semantic color opacity modifiers remain in the two repaired JSX files. Host `globals.css` token presence inspected; actual contrast, print layout, mobile/zoom behavior and all remaining components not certified.


## Phase 4 Batch 2 — inspected entry-surface inventory

Source: `SuperadminBillingInvoicesList.tsx` at `fbbee84f639535d1fb6a86fe07276601b129d848` (blob `7ccdf4ee6ef1cf897fc3e1112daed5def2c73281`). Static literal utilities mapped to existing host colors: `bg-bg-page`, `bg-card`, `bg-danger-bg`, `bg-info-bg`, `bg-primary-subtle`, `bg-success-bg`, `bg-warning-bg`, `border-border`, `divide-border`, `ring-border-focus`, `text-danger`, `text-info`, `text-success`, `text-text-primary`, `text-text-secondary`, `text-warning`. Observed radius/shadow/motion utilities: `rounded-lg`, `rounded-xl`. This is an exact lexical inventory of the inspected entry file, not the full module tree or dynamically assembled class names. The original canonical foreground/status/focus tokens and chart/radius/typography mappings require host reconciliation; do not equate available host aliases with full design compliance. Initial co-located en/hi catalog entries prepared; next-intl runtime absent. All live operations remain subject to verified contracts; no visual/WCAG certification or runtime test.
