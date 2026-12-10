# owner_notifications — Domain boundaries

- Domain owns only heading, navigation, default redirect and URL composition. Leaf business records, filter state and preference controls stay in their respective submodules.
- Preserve every existing record, channel, label, default, action, empty state and route. Root forwards query values; no new route or compatibility screen.
- Role navigation owns its static inert bell. Do not wire it to Inbox, unread counts, Preferences, or delivery. Notices broadcast storage and controls, Profile and PG Settings placeholders, Dashboard alerts and other-role notification services remain independent.
- Do not invent notification events, read-state persistence, channel integrations, APIs, permissions or workflows. No sibling business imports.
- Existing legacy theme classes, alert-only saves and inert controls are preserved; not approved patterns. Runtime, backend, security, CI and five-gate qualification are NOT_VERIFIED.
