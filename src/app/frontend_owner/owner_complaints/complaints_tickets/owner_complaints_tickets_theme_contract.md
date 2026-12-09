# Owner Complaints Tickets — Observed Theme Contract
S08A preserves existing CSS classes in SampleMain, SampleTable and SampleModal.
| Observed token family | Use |
|---|---|
| bg-card, bg-page, bg-input | surfaces |
| border-border, text-primary, text-secondary | borders and text |
| var(--text-disabled), var(--bg-overlay) | secondary text and cancel surface |
| border-border/50, bg-page/30, bg-page/50 | existing opacity variants |
| #1A3A5C, #122a42, #F5A623 | existing hardcoded action/focus/room accent |
| green, blue, orange, gray, red, white, black palette utilities | existing badges, action buttons, backdrop and modal |
The raw colors, opacity, brand foreground, disabled/hover-only controls and modal focus behavior are known legacy exceptions, not compliant tokens. Preserve them during structural-only migration; no new palette introduced. Visual/runtime verification excluded. Oversight chart colors remain outside S08A.
