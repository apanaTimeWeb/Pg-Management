# Owner Inventory — Forbidden Patterns
- Domain root, layout, navigation config and route utility are routing-only. No inventory records, state, business calculation, component rendering or mutation belongs here.
- Keep the four planned leaf ownership boundaries and original five sidebar links. Do not create sibling business dependencies, a role-wide inventory store, duplicate legacy business trees or barrels. Domain routing may consume leaf URL maps only.
- Kitchen Stock and the Kitchen Inventory panel belong to inventory_items; do not combine their distinct original presentations or copy their markup into Food. The legacy mixed Food page is a temporary composition host only.
- Keep six legacy entries as query-preserving routing-only redirects; do not delete working public aliases or invent unverified endpoints.
- Do not claim runtime, backend, security, theme, accessibility, CI, standalone or delivery-freeze qualification from structural closure.
