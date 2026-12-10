# Owner Inventory Items — Forbidden Patterns
- Do not duplicate item catalogue/table/fixtures or low-stock filtering in a sibling feature or legacy route.
- Do not use an undeclared title, infer view from presentation text, calculate a different stock threshold, or add fake CRUD. The existing Low Stock status drives its subset.
- Keep routes thin; URL config contains only route/endpoint definitions. Legacy redirects must retain repeated/unrelated query parameters.
- Keep local search state and derived rows in the leaf hook; no role-wide business bucket, barrel or sibling business import.
- Do not claim backend, theme, runtime, security, CI or standalone qualification from this source-only migration.


### S10E1
Do not duplicate the kitchen panel or standalone stock empty UI in Food or invent a shared dataset/stock mutation. The mixed legacy Mess/Food route may mount the exported kitchen panel at the existing tab boundary only; no reverse business dependency or data flow. Do not merge the distinct empty and populated kitchen views.
