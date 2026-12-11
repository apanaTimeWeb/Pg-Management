# Expenses — Theme Contract

Existing Header/List/Modal use bg-card, bg-input, border, text-primary, text-secondary, text-danger, bg-primary, bg-primary-hover, text-warning and old arbitrary radius/opacity. Preserved sample placeholder has raw indigo/blue/green palettes and gradients. New restriction text uses existing semantic secondary text. No palette redesign authorized; exact token and accessibility audit remains unverified.

Host globals.css remains the current token source. Supplied UI/UX semantic tokens are the target. Dark/light, contrast, responsive, zoom and motion manager_finance_expenses_tests NOT_VERIFIED.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 4 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
