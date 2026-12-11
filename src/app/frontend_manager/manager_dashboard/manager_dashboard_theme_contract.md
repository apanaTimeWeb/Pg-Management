# Dashboard domain shell theme contract

Shell consumes `bg-card`, `border-border`, `rounded-md`, `text-primary-text`, `bg-primary-subtle`, `text-text-secondary`, `hover:bg-surface-hover`, `focus-visible:ring-focus-ring`. Global token source: `src/app/globals.css` and the supplied UI/UX design document. Child views have their own contracts. Legacy child styling remains pending verification.

## Minor remediation Batch 3

Verified existing global @theme and Manager-scoped light/dark CSS; 3 source files updated in this feature. Named aliases replace only defined variables; status badge surfaces retain explicit status text and use primary-text for contrast. Verified numeric contrast on current four surface tokens in both themes. Intentional print/brand or ambiguous palette and undefined on-color tokens remain deferred. No global stylesheet, routes or storage modified. Browser visual, responsive and assistive-technology certification remains NOT_VERIFIED.
