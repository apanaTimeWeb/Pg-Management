# Owner Complaints — Domain Boundaries
- Keep complaints, assignment and history sample views inside the same complaints_tickets lifecycle. Do not create one submodule per table, modal, tab or route.
- Do not merge or delete the distinct existing Complaint Oversight screen until its complete relocation. Do not remove supported legacy URL entries; they must remain route-only redirects.
- No cross-domain business imports, fabricated endpoints, live ticket mutations, new storage, route exposure outside existing owner layout or change to authentication.
- Maintenance contracts/preventive schedules remain in owner_maintenance. No sibling business reuse.
- No CI, backend or runtime work under the current structural-only scope. Do not claim runtime, standalone or release qualification.

### S08C
Do not put business logic in the domain shell or redirect entries. Consume the typed leaf URL configuration for complaint navigation; do not reintroduce raw old URLs in migrated consumers. Preserve fixed legacy view mappings, unrelated query parameters, root Oversight default and canonical sample default. The old component export was removed after Owner-role reference inspection; do not recreate a facade or second business implementation. At S08C Maintenance was unchanged; S09D subsequently migrated its route ownership without introducing a new role or workflow.

### Final naming contract
Use the single canonical leaf, exact root `_url_config.ts`, role/module-prefixed child folders and direct imports. Route helpers remain separate from URL definitions. Do not introduce new business behavior during later migrations.

### S09D1
Complaint Log belongs to complaints_tickets; no duplicate Maintenance log implementation. Existing Maintenance compatibility composition may mount leaf exports at routing boundary only.

### S09D final closure
Use exact OwnerComplaintsTicketsMain as canonical view entry. The separate owner_maintenance/management routing host may consume Log hook/table exports only for the preserved mixed UI. Do not import maintenance business artifacts into complaints_tickets.
