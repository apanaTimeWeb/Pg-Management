# Check-in / Check-out theme contract

Existing views use legacy bg-page, bg-card, bg-input, border-border, text-primary and text-secondary, as well as raw palette classes and opacity modifiers. Preserve original visuals during the structural migration. Follow the supplied Web UI/UX rulebook's canonical semantic tokens and accessibility priority during dedicated repair. Exact consumed-token sweep and dark/light, focus, motion and seven-viewport validation NOT_VERIFIED.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 2 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
