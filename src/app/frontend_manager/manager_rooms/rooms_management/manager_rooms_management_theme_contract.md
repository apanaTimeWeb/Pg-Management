# Rooms Management — Theme Contract

Existing extracted views consume bg-card, bg-page, bg-input, border-border, text-primary, text-secondary; legacy raw green/purple/blue/orange/gray/indigo classes and opacity modifiers remain. Alternative views also use bg-primary-subtle, bg-info-bg, bg-success-bg, bg-danger-bg and text-theme-primary. New loading/error and navigation use semantic text-text-secondary, text-text-primary, border-border and bg-card. The host globals.css is the existing token source; the supplied UI/UX semantic token contract remains target. No visual redesign was approved. Exact token replacement, modal accessibility, dark/light, reduced motion and viewport verification are NOT_VERIFIED; no WCAG or UI release pass claimed.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 3 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
