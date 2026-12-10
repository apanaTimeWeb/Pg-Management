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
The raw colors, opacity, brand foreground, disabled/hover-only controls and modal focus behavior are known legacy exceptions, not compliant tokens. Preserve them during structural-only migration; no new palette introduced. Visual/runtime verification excluded. Oversight chart colors were outside S08A and are now relocated unchanged.

### S08B observed Oversight theme
Statistics, Charts, Filters, Table, DetailModal and Main preserve original markup and classes. Existing bg-card/page/input, border-border, text-primary/secondary, success/warning/danger text and backgrounds; literal #2D7D9A, #94A3B8, #fff, #EF4444, #F59E0B, #22C55E and rgba(45,125,154,0.1/0.2), rgba(255,255,255,0.05), dark chart theme, black/60 modal, page/50, primary/30, hover opacity variants remain known legacy exceptions. No global CSS or palette change. No theme certification or browser verification.

### S08C
New domain shell uses existing border-border, text-text-primary, hover:bg-page and focus-visible:outline-border-focus. No leaf business component CSS, charts, fixture or UI logic changed. Sidebar selection matching changed only for complaint query views, not sidebar palette. Legacy styling exceptions above remain documented.

### Final structural naming closure
Folder and artifact renames and import rewrites only; existing business markup and CSS are unchanged. No visual verification or theme qualification claimed.

### S09D1
Original Maintenance Complaint Log table styling, status classes and date presentation relocated unchanged; LogMain reuses existing spinner/refresh styles.


### S11E1
Original Food Feedback card and Food Complaints KPI markup/classes retained, including palette utilities and existing opacity/variable exceptions. No visual qualification.
