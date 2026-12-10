# notifications_preferences — Theme contract (S17C source inventory)

Original presentation preserved, not visually remediated.

| Component | Existing theme usage |
| --- | --- |
| Main | bg-card, border-border/50, shadow-sm, rounded-2xl |
| Header | text-primary, text-[var(--text-disabled)] |
| List | space-y-6 |
| Card | border-border/50, hover:border-border, bg-page/30, bg-card, shadow-sm, text-primary, text-[var(--text-disabled)]; channel icon colors text-blue-500, text-purple-500, text-orange-500, text-green-500, text-red-500 |
| Toggle | bg-gray-200, text-secondary, peer-focus:outline-none, peer-checked:after:border-white, after:bg-card, after:border-border, peer-checked:bg-[#F5A623] |
| Save | border-border/50, bg-[#F5A623], hover:bg-[#e09612], text-white, shadow-sm |

The locked Always On badge and native uncontrolled switches retain their existing styling, defaults and behavior. Hardcoded palette/hex, arbitrary variable utility, opacity modifiers and focus treatment are legacy debt, not approved patterns. No theme CSS or appearance changes. Token mapping, contrast, dark mode, keyboard and responsive behavior remain NOT_VERIFIED against WEB_FRONTEND_UI_UX_DESIGN.md.
