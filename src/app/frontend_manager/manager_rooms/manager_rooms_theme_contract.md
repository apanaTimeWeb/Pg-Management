# Rooms domain shell theme contract

Navigation uses bg-card, border-border, bg-primary-subtle, text-text-primary, text-text-secondary, hover:bg-page and focus-visible:ring-2. Child theme contract is local. Runtime contrast and responsive validation pending.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 5 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
