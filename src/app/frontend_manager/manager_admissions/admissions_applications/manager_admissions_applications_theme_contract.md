# Applications theme contract

Existing manager_admissions_applications_components consume bg-page, bg-card, bg-input, border-border, text-primary and text-secondary. Legacy indigo/green/red/orange palette classes remain; enquiries also uses raw rgba and primary/success variants. Preserve current visuals for structural migration; future token alignment must follow supplied UI/UX design and host globals.css. Theme parity, dark mode, motion and all seven responsive widths NOT_VERIFIED.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 3 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
