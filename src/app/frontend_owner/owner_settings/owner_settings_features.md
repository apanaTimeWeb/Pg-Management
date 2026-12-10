# Owner PG Settings — Domain Map

**Migration status:** STRUCTURAL_MIGRATION_COMPLETE — S18A–S18C (source scope only).

## Ownership

PG Settings owns two independent configuration views within one leaf; no verified backend aggregate or update contract.

## Historical sources

- `pg_settings/page.tsx` — removed in S18A; legacy redirect retained.
- `owner_settings_components/OwnerSettingsMain.tsx` — removed in S18B; canonical operational view retained.

## Canonical submodule

- `settings_configuration`

## Evidence and scope

- Source baseline: `b5c8858275f55fe165d8ed24a4534b308efd47f5` on `gpt_superadmin_review`.
- Existing behavior and unique features must be preserved; no feature eviction.
- Candidate names are the approved migration baseline, not a verified backend contract.
- Existing routes remain authoritative until their atomic migration batch is completed.
- Final documentation, five-gate qualification, API/MSW integration, runtime verification and delivery freeze: NOT_VERIFIED.

## S18A — Sample configuration
- Baseline 7b8c50ca89e81b3af8eb2de88583eb6922ea4d91. Move original pg_settings screen to settings_configuration/sample. Legacy path redirects temporarily via Next config; sidebar uses canonical sample route, preserving destination and active state. OwnerSettingsMain and its existing route/error/loading/config are unchanged pending S18B.
- Original 10 tabs, 3 implemented panels and 7 placeholders, mobile menu, desktop navigation, uncontrolled fields and alert-only save retained. No hook beyond existing local Main state justified. No invented persistence.
- Property context reads propertiesApi.listByOwner; OwnerProperties exposes listAll/listByOwner/getById/create, not settings update. Creation owns nightEntryTime, noticePeriodDays, rentCycleDate and other property fields; directory details displays those and owns pricing/deletion. OwnerPricing is separate; Manager settings has independent local state/alert. OwnerSettingsMain reads session/property context and simulates save, not a property update. Notifications placeholder stays here, not linked to owner_notifications. No service relocation. Inspected target-branch sources; not exhaustive repository-wide consumer audit.
- Source-only; original theme debt retained. Installed Next docs unavailable through connector; existing redirect convention followed. S18B operational migration and domain closure follow independently under 18-path limit.

## S18B — Property Rules & Settings
- Baseline e88e0255d1100d532787c7fcef991dfdbf27a6f0. Existing OwnerSettingsMain moved to settings_configuration canonical page. Domain root forwards query values to operational route; existing sample destination remains unchanged. Original domain error/loading files retained at ancestor boundary, pending final ownership reconciliation S18C. Legacy role URL constant /owner/settings remains unchanged pending S18C.
- Main, Header, FinancialRules, OperationalRules, Save, PropertySnapshot, AdminAccess, Empty, hook, local types and defaults/timer constants separated. Render-time session access, property context selection/fallback, four controlled fields and parseInt behavior, input constraints, 800ms simulation and 3000ms success reset preserved. No form reset on property selection, no persistence or timer cleanup introduced. Existing copy about staff/manager propagation remains copy only.
- Property API exposes reads/create only; creation and directory own stored property fields and separate pricing workflows. Manager settings local state and alert remain independent. Targeted inspection; no verified settings-update consumer, no service relocation. No notification integration.
- 18 physical paths (12 added, 5 modified, 1 deleted). Sample implementation unchanged. Source-only; installed Next docs unavailable through connector, established query redirect convention followed. S18C final navigation/config/docs and ancestor boundary reconciliation pending. Runtime/build/backend/security/CI excluded.

## S18C — Domain structural closure
- Pure pass-through layout, query-forwarding default operational redirect and canonical owner_settings_url_config.ts. Sidebar still targets sample, active on root and both views. OWNER_URLS.SETTINGS now targets operational canonical route. Historical /owner/settings string (previously registered in both legacy configs but no physical route or redirect found) is resolved via explicit temporary redirect to operational view; legacy sample redirect unchanged. Historical OWNER_SETTINGS_URL export retained in canonical config; generic url_config.ts removed. No new visible navigation controls or business screen.
- Existing domain loading/error files are shared ancestor boundaries for both migrated screens and default redirect. Retained byte-for-byte at domain root deliberately; moving them into leaf would narrow root coverage. No duplicate boundary or change to retry/loading UI. Leaf owns all actual business components and state.
- Sample and operational component, hook, type, constant and leaf route files unchanged. Distinct 10 sample tabs / 3 panels / 7 placeholders, alert-only save, uncontrolled state, inert logo and mobile/desktop selection; operational 4 controlled values, context/session, auto-selection and fallback, snapshot, empty, Admin Access copy, 800/3000ms simulated save. No backend update or manager propagation.
- Re-inspected OwnerPropertyContext, OwnerProperties, OwnerCreate, directory create/details, OwnerPricing, Manager settings hook, Owner Notification Preferences and Profile placeholder. All remain independent; stored property fields are not operational form persistence. No settings API or integration invented. Default-branch search for legacy symbols returned no matches; target-branch tree and targeted route/source reads do not prove exhaustive repository-wide consumer closure.
- Existing token debt and role shell size remain outside structural scope. Installed Next docs unavailable through connector; existing project alias and query conventions used. No runtime/build/backend/security/CI or full qualification.
