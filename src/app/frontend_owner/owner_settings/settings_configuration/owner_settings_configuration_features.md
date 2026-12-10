# Owner PG Settings — Configuration

Status: STRUCTURAL_MIGRATION_COMPLETE — S18A–S18C, source scope only.

## Purpose and inventory
Sample view: ten original tabs (General Info, Room Settings, Fee Settings, Admissions, Mess / Food, Leave Settings, Visitor Settings, Complaints SLA, Notifications, House Rules). General, Fees and House Rules contain native uncontrolled inputs; seven remaining tabs render the original placeholder. No settings endpoint verified; save only calls alert('Settings Saved Successfully!').

## Component responsibility
SampleMain owns activeTab and isMobileMenuOpen; SampleHeader owns original save; SampleNavigation owns responsive tab presentation and callbacks; SampleGeneral, SampleFees, SampleRules and SamplePlaceholder own original panel markup. SampleConstants owns tab metadata; SampleTypes derives tab IDs. Sample route and legacy alias in URL config.

## Edge cases
- Tab changes unmount implemented panels; revisiting resets native default values. No shared controlled form or persistence added.
- Mobile menu closes on selection; desktop selection does not close mobile state.
- Logo uploader remains inert; notification and other placeholders remain unimplemented; original text preserved, not a delivery contract.
- Operational view remains a separate context-backed simulation; no merging of sample defaults with property creation defaults.

Source-only; runtime/build/backend/security/CI and full qualification excluded.

## S18B — Operational property rules
- Canonical page renders OwnerSettingsConfigurationMain; legacy domain root redirects here with query values. Existing ancestor loading/error boundaries unchanged; sample page remains independent. No verified API endpoints.
- Hook owns original session read, property context effect (first property if all and present), find-or-first fallback, local form values and simulated save. Constants retain dueDate 5, lateFine 50, noticeDays 30, nightEntryTime 22:00 and 800/3000ms delays. Types describe local values, not an update contract.
- Header and Empty preserve original messages; FinancialRules and OperationalRules own controlled input markup and original native constraints/parsing. Save displays original disabled/success states. PropertySnapshot displays name/type/city/bedsPlanned with original fallbacks. AdminAccess shows original copy and owner name; no propagation is implemented.
- Edge cases: no properties shows original empty state even before context loading resolves; invalid selection uses first-property fallback without rewriting selection; no form reset on switching properties; empty numeric input still parseInt behavior; no property on submit returns immediately; original nested timers and no cleanup retained.
- OwnerProperties reads/create, property directory/create, pricing and Manager settings remain separate. No changes to sample code, shared context or other role. Source-only.

## S18C — Domain reconciliation
Domain aggregates the two unchanged leaf URLs, retains query-preserving operational default and sample sidebar destination, and resolves the registered legacy role settings URL to operational view. Shared ancestor loading/error files remain unchanged for both routes and default redirect. No added navigation, feature state, data contract or business code. All original sample and operational source files unchanged. Independent property, pricing, Manager Settings, Notifications and Profile ownership retained.
