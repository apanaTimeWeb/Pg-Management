# Owner PG Settings — Domain Map

**Migration status:** PARTIAL — S18A sample configuration structurally migrated; operational view and domain closure pending.

## Ownership

PG Settings. Independent Tier 3 candidate; verify aggregate boundaries against supplied contracts before final closure.

## Existing sources

- `pg_settings`
- `owner_settings`

## Candidate autonomous capabilities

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
