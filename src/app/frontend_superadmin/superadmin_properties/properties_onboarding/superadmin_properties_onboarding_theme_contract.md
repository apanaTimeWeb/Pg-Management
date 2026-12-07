# Theme contract
Existing wizard UI retained; new preview notice uses semantic tokens. Existing legacy colors, viewport overflow and accessibility unresolved; NOT_VERIFIED.


Batch 5: semantic card/border/text tokens, primary-subtle and status palette retained; responsive two/three/six-column stepper and motion-safe transition. Final review uses breakable text and no fixed-height form container. Visual WCAG verification remains deferred.


## Phase 4 Batch 2 — inspected entry-surface inventory

Source: `SuperadminPropertiesOnboardingScreen.tsx` at `fbbee84f639535d1fb6a86fe07276601b129d848` (blob `b9a887976e121395260090793cc5afa394440d1a`). Static literal utilities mapped to existing host colors: `bg-bg-page`, `bg-card`, `bg-overlay`, `bg-primary-subtle`, `bg-success-bg`, `border-border`, `border-success`, `text-success`, `text-text-primary`, `text-text-secondary`, `text-warning`. Observed radius/shadow/motion utilities: `duration-xslow`, `rounded-2xl`, `rounded-3xl`, `rounded-lg`, `rounded-xl`, `shadow-md`, `shadow-sm`. This is an exact lexical inventory of the inspected entry file, not the full module tree or dynamically assembled class names. The original canonical foreground/status/focus tokens and chart/radius/typography mappings require host reconciliation; do not equate available host aliases with full design compliance. Initial co-located en/hi catalog entries prepared; next-intl runtime absent. All live operations remain subject to verified contracts; no visual/WCAG certification or runtime test.
