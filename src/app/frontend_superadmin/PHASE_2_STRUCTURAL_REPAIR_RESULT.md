# Phase 2 — Remaining structural repair checkpoint

Baseline commit: `bc9cd731985e4341ae9f90604c11a7f8dfaea06d`. Status: PARTIAL / REPAIR_REQUIRED. Physical G3 target-range check satisfied, not full five-gate closure.

## Qualification ledger

Counts exclude routes, docs, configs, contracts, mocks, locales and tests per Architecture V1 lines 755–765.

| Physical capability | Executable files | G3 count | Host stubs | Preview harness | G4/G5 |
|---|---:|---|---|---|---|
| `superadmin_affiliates/affiliates_partners` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_analytics/analytics_reports` | 9 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_audit/audit_logs` | 8 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_backups/backups_recovery` | 7 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_billing/billing_invoices` | 5 | Within target | Present (preview scope) | Authored, unexecuted | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_billing/billing_refunds` | 5 | Within target | Present (preview scope) | Authored, unexecuted | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_billing/billing_transactions` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_communication/communication_announcements` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_dashboard/dashboard_overview` | 8 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_data_governance/data_governance_duplicates` | 5 | Within target | Present (preview scope) | Authored, unexecuted | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_data_governance/data_governance_records` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_feature_flags/feature_flags_controls` | 7 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_infrastructure/infrastructure_health` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_integrations/integrations_providers` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_login/login_authentication` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_marketing/marketing_leads` | 5 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_master_data/master_data_catalog` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_owners/owners_detail` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_owners/owners_directory` | 8 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_plans/plans_subscriptions` | 10 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_profile/profile_account` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_properties/properties_onboarding` | 6 | Within target | Present (preview scope) | Authored, unexecuted | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_properties/properties_portfolio` | 6 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_settings/settings_configuration` | 9 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_tickets/tickets_helpdesk` | 10 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |
| `superadmin_users/users_directory` | 7 | Within target | Missing | Not established | NOT_VERIFIED / CONTRACT_MISSING |

## Source-backed changes

- Affiliates, integrations and marketing: typed existing view identity, module-local view hook and contract-unavailable panel. Removed dynamic icon require and obsolete main paths (three renamed/replaced components). Existing generic sample view and navigation labels retained. No partner, campaign or provider lifecycle fabricated.
- Backups, communications, infrastructure, profile and data governance: extracted actual existing JSX panels into local components; unconnected service buttons remain visible but disabled. Independent backend lifecycle boundaries still need verified API ownership. Profile session read isolated in host wrapper, legacy login session adapter retained as explicit host dependency.
- Users and properties: typed existing sample data and local filter/selection behavior; 300ms debounce; role/status filters stay within the existing lifecycle. Billing records: sample-only classification and search, no generic sample represented as live transaction/log data.
- Master data: local typed category/draft/record state, immutable updates and preview-only changes; existing 16 categories and modal operations retained. Login page delegates to a business component; existing demo authentication preserved, explicitly warn against real credentials, remove unverified security/scale claims. P0 authentication and authorization remain unresolved.
- Invoices, refunds, duplicate review and onboarding: isolated preview harness and bootstrap authored. Onboarding injects cancel navigation; invoice/refund harnesses select ACTIVE_RECORDS/EMPTY_DATA from local source data. No invented server URL, MSW transport failure simulation or claim of standalone compilation. Empty host-stub files are deliberate for the isolated previews without external host service imports; they do not prove complete host portability.
- Generic sample screens retained for source preservation; complete canonical screen reconciliation and business functional equivalence remain unverified. Independent workflows not promoted on labels alone: G4/G5 contracts missing. Existing legacy components, token violations and placeholder controls not all repaired.

## Physical verification and limitations

- 22 role roots, 26 physical capability folders; all 26 within 5–20 executable business source files. No nano/mega modules by count. Count alone is not architecture acceptance.
- Changed-code static literal absolute-import resolution performed in two cumulative batches covering 98 distinct changed TypeScript/TSX files (57 first pass and 43 incremental files, two overlapping). No missing physical path in inspected sources; final small empty-state edits add no imports. This does not verify compiler symbols, relative/dynamic imports, unchanged consumers or behavior.
- Explicit external dependencies found: login host CSS and ThemeToggle; Profile host wrapper reads legacy login session adapter. New isolated preview components do not consume an unrelated business service.
- Three replaced legacy component paths: SuperadminAffiliatesMain.tsx → SuperadminAffiliatesPartnersMain.tsx; SuperadminIntegrationsMain.tsx → SuperadminIntegrationsProvidersMain.tsx; SuperadminMarketingMain.tsx → SuperadminMarketingLeadsMain.tsx. Corresponding page imports updated. No feature removal claimed; behavior equivalence NOT_VERIFIED.
- Git direct access failed DNS resolution (git ls-remote github.com); no local checkout. TypeScript, lint, build, Vitest, E2E, standalone harness execution and full accessibility verification NOT_EXECUTED. Git connector tree checks are physical repository checks, not runtime tests.
- No change outside Superadmin. Existing Phase 1 host aliases remain untouched. Main branch must not be updated.

## Unresolved acceptance blockers

G4: standalone harness and complete ambient host contracts for remaining 22 capabilities; full standalone compilation and MSW parity for every real transport contract. G5: authoritative backend lifecycle/permissions/tenant policy/API envelope, missing verified operations, retention, data and authorization. No fake endpoints. P0 client localStorage authentication and business persistence, production authorization, unsafe legacy adapters and unverified destructive workflows remain open. G1/G2 final qualification of remaining independent tabs, canonical screen reconciliation, complete naming/size checks, dependency firewall sweep and UI/UX semantic tokens/accessibility still require evidence. Previous audit findings retained; no phase freeze or release-ready declaration.
