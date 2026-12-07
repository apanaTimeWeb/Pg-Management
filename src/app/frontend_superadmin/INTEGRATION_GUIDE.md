# Superadmin structural migration — integration guide

Status: PARTIAL. Base navigation checkpoint: ad9846561a2d0f7e7cd2b1fecd65b7f9992562a1.

## Route preservation matrix
| Original domain | Canonical entry | Primary capability |
|---|---|---|
| /frontend_superadmin/superadmin_affiliates | /frontend_superadmin/superadmin_affiliates | /frontend_superadmin/superadmin_affiliates/affiliates_partners |
| /frontend_superadmin/superadmin_analytics | /frontend_superadmin/superadmin_analytics | /frontend_superadmin/superadmin_analytics/analytics_reports |
| /frontend_superadmin/superadmin_audit_logs | /frontend_superadmin/superadmin_audit | /frontend_superadmin/superadmin_audit/audit_logs |
| /frontend_superadmin/superadmin_backups | /frontend_superadmin/superadmin_backups | /frontend_superadmin/superadmin_backups/backups_recovery |
| /frontend_superadmin/superadmin_billing | /frontend_superadmin/superadmin_billing | /frontend_superadmin/superadmin_billing/billing_transactions |
| /frontend_superadmin/superadmin_communication | /frontend_superadmin/superadmin_communication | /frontend_superadmin/superadmin_communication/communication_announcements |
| /frontend_superadmin/superadmin_dashboard | /frontend_superadmin/superadmin_dashboard | /frontend_superadmin/superadmin_dashboard/dashboard_overview |
| /frontend_superadmin/superadmin_data_management | /frontend_superadmin/superadmin_data_governance | /frontend_superadmin/superadmin_data_governance/data_governance_records |
| /frontend_superadmin/superadmin_feature_flags | /frontend_superadmin/superadmin_feature_flags | /frontend_superadmin/superadmin_feature_flags/feature_flags_controls |
| /frontend_superadmin/superadmin_integrations | /frontend_superadmin/superadmin_integrations | /frontend_superadmin/superadmin_integrations/integrations_providers |
| /frontend_superadmin/superadmin_login | /frontend_superadmin/superadmin_login | /frontend_superadmin/superadmin_login/login_authentication |
| /frontend_superadmin/superadmin_marketing | /frontend_superadmin/superadmin_marketing | /frontend_superadmin/superadmin_marketing/marketing_leads |
| /frontend_superadmin/superadmin_master_data | /frontend_superadmin/superadmin_master_data | /frontend_superadmin/superadmin_master_data/master_data_catalog |
| /frontend_superadmin/superadmin_owners | /frontend_superadmin/superadmin_owners | /frontend_superadmin/superadmin_owners/owners_directory |
| /frontend_superadmin/superadmin_pgs | /frontend_superadmin/superadmin_properties | /frontend_superadmin/superadmin_properties/properties_portfolio |
| /frontend_superadmin/superadmin_plans | /frontend_superadmin/superadmin_plans | /frontend_superadmin/superadmin_plans/plans_subscriptions |
| /frontend_superadmin/superadmin_profile | /frontend_superadmin/superadmin_profile | /frontend_superadmin/superadmin_profile/profile_account |
| /frontend_superadmin/superadmin_settings | /frontend_superadmin/superadmin_settings | /frontend_superadmin/superadmin_settings/settings_configuration |
| /frontend_superadmin/superadmin_system_management | /frontend_superadmin/superadmin_infrastructure | /frontend_superadmin/superadmin_infrastructure/infrastructure_health |
| /frontend_superadmin/superadmin_tickets | /frontend_superadmin/superadmin_tickets | /frontend_superadmin/superadmin_tickets/tickets_helpdesk |
| /frontend_superadmin/superadmin_users | /frontend_superadmin/superadmin_users | /frontend_superadmin/superadmin_users/users_directory |

Owner detail: legacy /frontend_superadmin/superadmin_owners/:id -> /frontend_superadmin/superadmin_owners/owners_detail/:id (fallback rewrite, existing static paths take precedence). Domain entry redirects preserve query parameters. next.config.ts is the single scoped host integration change for Superadmin aliases; no other role routes are changed.

## Physical source mapping
| Previous path | Current path |
|---|---|
| `SuperAdmin_components/SuperAdminRequireSuperAdmin.tsx` | `superadmin_login/login_authentication/components/SuperAdminRequireSuperAdmin.tsx` |
| `superadmin_affiliates/config/superadmin_affiliates.navigation.url_config.ts` | `superadmin_affiliates/affiliates_partners/config/superadmin_affiliates_partners.url_config.ts` |
| `superadmin_affiliates/page.tsx` | `superadmin_affiliates/affiliates_partners/page.tsx` |
| `superadmin_affiliates/superadmin_affiliates_components/SuperadminAffiliatesMain.tsx` | `superadmin_affiliates/affiliates_partners/components/SuperadminAffiliatesMain.tsx` |
| `superadmin_analytics/config/superadmin_analytics.navigation.url_config.ts` | `superadmin_analytics/analytics_reports/config/superadmin_analytics_reports.url_config.ts` |
| `superadmin_analytics/error.tsx` | `superadmin_analytics/analytics_reports/error.tsx` |
| `superadmin_analytics/loading.tsx` | `superadmin_analytics/analytics_reports/loading.tsx` |
| `superadmin_analytics/page.tsx` | `superadmin_analytics/analytics_reports/page.tsx` |
| `superadmin_analytics/superadmin_analytics_components/SuperAdminAnalyticsCharts.tsx` | `superadmin_analytics/analytics_reports/components/SuperAdminAnalyticsCharts.tsx` |
| `superadmin_analytics/superadmin_analytics_components/SuperAdminAnalyticsHeader.tsx` | `superadmin_analytics/analytics_reports/components/SuperAdminAnalyticsHeader.tsx` |
| `superadmin_analytics/superadmin_analytics_components/SuperAdminAnalyticsKPIs.tsx` | `superadmin_analytics/analytics_reports/components/SuperAdminAnalyticsKPIs.tsx` |
| `superadmin_analytics/superadmin_analytics_components/SuperAdminAnalyticsTopProperties.tsx` | `superadmin_analytics/analytics_reports/components/SuperAdminAnalyticsTopProperties.tsx` |
| `superadmin_analytics/superadmin_analytics_components/SuperadminAnalyticsMain.tsx` | `superadmin_analytics/analytics_reports/components/SuperadminAnalyticsMain.tsx` |
| `superadmin_analytics/superadmin_analytics_hooks/SuperadminUseSuperAdminAnalyticsData.ts` | `superadmin_analytics/analytics_reports/hooks/SuperadminUseSuperAdminAnalyticsData.ts` |
| `superadmin_analytics/superadmin_analytics_types/SuperAdminAnalytics.types.ts` | `superadmin_analytics/analytics_reports/types/SuperAdminAnalytics.types.ts` |
| `superadmin_analytics/superadmin_analytics_utils/SuperAdminAnalytics.constants.ts` | `superadmin_analytics/analytics_reports/utils/SuperAdminAnalytics.constants.ts` |
| `superadmin_analytics/url_config.ts` | `superadmin_analytics/analytics_reports/config/superadmin_analytics_reports.url_config.ts` |
| `superadmin_audit_logs/config/superadmin_audit_logs.navigation.url_config.ts` | `superadmin_audit/audit_logs/config/superadmin_audit_logs.url_config.ts` |
| `superadmin_audit_logs/error.tsx` | `superadmin_audit/audit_logs/error.tsx` |
| `superadmin_audit_logs/loading.tsx` | `superadmin_audit/audit_logs/loading.tsx` |
| `superadmin_audit_logs/page.tsx` | `superadmin_audit/audit_logs/page.tsx` |
| `superadmin_audit_logs/superadmin_audit_logs_components/SuperAdminAuditLogsFilters.tsx` | `superadmin_audit/audit_logs/components/SuperAdminAuditLogsFilters.tsx` |
| `superadmin_audit_logs/superadmin_audit_logs_components/SuperAdminAuditLogsHeader.tsx` | `superadmin_audit/audit_logs/components/SuperAdminAuditLogsHeader.tsx` |
| `superadmin_audit_logs/superadmin_audit_logs_components/SuperAdminAuditLogsTimeline.tsx` | `superadmin_audit/audit_logs/components/SuperAdminAuditLogsTimeline.tsx` |
| `superadmin_audit_logs/superadmin_audit_logs_components/SuperadminAuditSecurityMain.tsx` | `superadmin_audit/audit_logs/components/SuperadminAuditSecurityMain.tsx` |
| `superadmin_audit_logs/superadmin_audit_logs_hooks/SuperadminUseSuperAdminAuditLogsData.ts` | `superadmin_audit/audit_logs/hooks/SuperadminUseSuperAdminAuditLogsData.ts` |
| `superadmin_audit_logs/superadmin_audit_logs_types/SuperAdminAuditLogs.types.ts` | `superadmin_audit/audit_logs/types/SuperAdminAuditLogs.types.ts` |
| `superadmin_audit_logs/url_config.ts` | `superadmin_audit/audit_logs/config/superadmin_audit_logs.url_config.ts` |
| `superadmin_backups/config/superadmin_backups.navigation.url_config.ts` | `superadmin_backups/backups_recovery/config/superadmin_backups_recovery.url_config.ts` |
| `superadmin_backups/page.tsx` | `superadmin_backups/backups_recovery/page.tsx` |
| `superadmin_backups/superadmin_backups_components/SuperadminBackupsMain.tsx` | `superadmin_backups/backups_recovery/components/SuperadminBackupsMain.tsx` |
| `superadmin_billing/config/superadmin_billing.navigation.url_config.ts` | `superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config.ts` |
| `superadmin_billing/page.tsx` | `superadmin_billing/billing_transactions/page.tsx` |
| `superadmin_billing/superadmin_billing_components/SuperadminBillingPaymentsMain.tsx` | `superadmin_billing/billing_transactions/components/SuperadminBillingPaymentsMain.tsx` |
| `superadmin_communication/config/superadmin_communication.navigation.url_config.ts` | `superadmin_communication/communication_announcements/config/superadmin_communication_announcements.url_config.ts` |
| `superadmin_communication/page.tsx` | `superadmin_communication/communication_announcements/page.tsx` |
| `superadmin_communication/superadmin_communication_components/SuperadminCommunicationMain.tsx` | `superadmin_communication/communication_announcements/components/SuperadminCommunicationMain.tsx` |
| `superadmin_dashboard/config/superadmin_dashboard.navigation.url_config.ts` | `superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config.ts` |
| `superadmin_dashboard/error.tsx` | `superadmin_dashboard/dashboard_overview/error.tsx` |
| `superadmin_dashboard/loading.tsx` | `superadmin_dashboard/dashboard_overview/loading.tsx` |
| `superadmin_dashboard/page.tsx` | `superadmin_dashboard/dashboard_overview/page.tsx` |
| `superadmin_dashboard/superadmin_dashboard_components/SuperAdminDashboardAcquisitionChart.tsx` | `superadmin_dashboard/dashboard_overview/components/SuperAdminDashboardAcquisitionChart.tsx` |
| `superadmin_dashboard/superadmin_dashboard_components/SuperAdminDashboardKpiGrid.tsx` | `superadmin_dashboard/dashboard_overview/components/SuperAdminDashboardKpiGrid.tsx` |
| `superadmin_dashboard/superadmin_dashboard_components/SuperAdminDashboardLatestRequestsTable.tsx` | `superadmin_dashboard/dashboard_overview/components/SuperAdminDashboardLatestRequestsTable.tsx` |
| `superadmin_dashboard/superadmin_dashboard_components/SuperadminDashboardMain.tsx` | `superadmin_dashboard/dashboard_overview/components/SuperadminDashboardMain.tsx` |
| `superadmin_dashboard/superadmin_dashboard_hooks/SuperadminUseSuperAdminDashboardData.ts` | `superadmin_dashboard/dashboard_overview/hooks/SuperadminUseSuperAdminDashboardData.ts` |
| `superadmin_dashboard/superadmin_dashboard_types/SuperAdminDashboard.types.ts` | `superadmin_dashboard/dashboard_overview/types/SuperAdminDashboard.types.ts` |
| `superadmin_dashboard/superadmin_dashboard_utils/SuperAdminDashboard.constants.ts` | `superadmin_dashboard/dashboard_overview/utils/SuperAdminDashboard.constants.ts` |
| `superadmin_dashboard/url_config.ts` | `superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config.ts` |
| `superadmin_data_management/config/superadmin_data_management.navigation.url_config.ts` | `superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config.ts` |
| `superadmin_data_management/page.tsx` | `superadmin_data_governance/data_governance_records/page.tsx` |
| `superadmin_data_management/superadmin_data_management_components/SuperadminDataManagementMain.tsx` | `superadmin_data_governance/data_governance_records/components/SuperadminDataManagementMain.tsx` |
| `superadmin_feature_flags/config/superadmin_feature_flags.navigation.url_config.ts` | `superadmin_feature_flags/feature_flags_controls/config/superadmin_feature_flags_controls.url_config.ts` |
| `superadmin_feature_flags/error.tsx` | `superadmin_feature_flags/feature_flags_controls/error.tsx` |
| `superadmin_feature_flags/loading.tsx` | `superadmin_feature_flags/feature_flags_controls/loading.tsx` |
| `superadmin_feature_flags/page.tsx` | `superadmin_feature_flags/feature_flags_controls/page.tsx` |
| `superadmin_feature_flags/superadmin_feature_flags_components/SuperAdminFeatureFlagsHeader.tsx` | `superadmin_feature_flags/feature_flags_controls/components/SuperAdminFeatureFlagsHeader.tsx` |
| `superadmin_feature_flags/superadmin_feature_flags_components/SuperAdminFeatureFlagsTable.tsx` | `superadmin_feature_flags/feature_flags_controls/components/SuperAdminFeatureFlagsTable.tsx` |
| `superadmin_feature_flags/superadmin_feature_flags_components/SuperAdminFeatureFlagsToolbar.tsx` | `superadmin_feature_flags/feature_flags_controls/components/SuperAdminFeatureFlagsToolbar.tsx` |
| `superadmin_feature_flags/superadmin_feature_flags_components/SuperadminFeatureFlagsMain.tsx` | `superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsMain.tsx` |
| `superadmin_feature_flags/superadmin_feature_flags_hooks/SuperadminUseSuperAdminFeatureFlagsData.ts` | `superadmin_feature_flags/feature_flags_controls/hooks/SuperadminUseSuperAdminFeatureFlagsData.ts` |
| `superadmin_feature_flags/superadmin_feature_flags_types/SuperAdminFeatureFlags.types.ts` | `superadmin_feature_flags/feature_flags_controls/types/SuperAdminFeatureFlags.types.ts` |
| `superadmin_feature_flags/url_config.ts` | `superadmin_feature_flags/feature_flags_controls/config/superadmin_feature_flags_controls.url_config.ts` |
| `superadmin_integrations/config/superadmin_integrations.navigation.url_config.ts` | `superadmin_integrations/integrations_providers/config/superadmin_integrations_providers.url_config.ts` |
| `superadmin_integrations/page.tsx` | `superadmin_integrations/integrations_providers/page.tsx` |
| `superadmin_integrations/superadmin_integrations_components/SuperadminIntegrationsMain.tsx` | `superadmin_integrations/integrations_providers/components/SuperadminIntegrationsMain.tsx` |
| `superadmin_lib/superadmin_api/SuperadminAudit.ts` | `superadmin_audit/audit_logs/api/SuperadminAudit.ts` |
| `superadmin_lib/superadmin_api/SuperadminAuth.ts` | `superadmin_login/login_authentication/api/SuperadminAuth.ts` |
| `superadmin_lib/superadmin_api/SuperadminOwnerRequests.ts` | `superadmin_owners/owners_directory/api/SuperadminOwnerRequests.ts` |
| `superadmin_lib/superadmin_api/SuperadminPlans.ts` | `superadmin_plans/plans_subscriptions/api/SuperadminPlans.ts` |
| `superadmin_lib/superadmin_api/SuperadminPlatform.ts` | `superadmin_dashboard/dashboard_overview/api/SuperadminPlatform.ts` |
| `superadmin_lib/superadmin_api/SuperadminPricing.ts` | `superadmin_properties/properties_portfolio/api/SuperadminPricing.ts` |
| `superadmin_lib/superadmin_api/SuperadminSettings.ts` | `superadmin_settings/settings_configuration/api/SuperadminSettings.ts` |
| `superadmin_lib/superadmin_api/SuperadminTickets.ts` | `superadmin_tickets/tickets_helpdesk/api/SuperadminTickets.ts` |
| `superadmin_lib/superadmin_auth/SuperadminGuards.ts` | `superadmin_login/login_authentication/utils/SuperadminGuards.ts` |
| `superadmin_lib/superadmin_auth/SuperadminSession.ts` | `superadmin_login/login_authentication/utils/SuperadminSession.ts` |
| `superadmin_login/config/superadmin_login.navigation.url_config.ts` | `superadmin_login/login_authentication/config/superadmin_login_authentication.url_config.ts` |
| `superadmin_login/error.tsx` | `superadmin_login/login_authentication/error.tsx` |
| `superadmin_login/loading.tsx` | `superadmin_login/login_authentication/loading.tsx` |
| `superadmin_login/page.tsx` | `superadmin_login/login_authentication/page.tsx` |
| `superadmin_login/url_config.ts` | `superadmin_login/login_authentication/config/superadmin_login_authentication.url_config.ts` |
| `superadmin_marketing/config/superadmin_marketing.navigation.url_config.ts` | `superadmin_marketing/marketing_leads/config/superadmin_marketing_leads.url_config.ts` |
| `superadmin_marketing/page.tsx` | `superadmin_marketing/marketing_leads/page.tsx` |
| `superadmin_marketing/superadmin_marketing_components/SuperadminMarketingMain.tsx` | `superadmin_marketing/marketing_leads/components/SuperadminMarketingMain.tsx` |
| `superadmin_master_data/config/superadmin_master_data.navigation.url_config.ts` | `superadmin_master_data/master_data_catalog/config/superadmin_master_data_catalog.url_config.ts` |
| `superadmin_master_data/page.tsx` | `superadmin_master_data/master_data_catalog/page.tsx` |
| `superadmin_master_data/superadmin_master_data_components/SuperadminMasterDataDeleteModal.tsx` | `superadmin_master_data/master_data_catalog/components/SuperadminMasterDataDeleteModal.tsx` |
| `superadmin_master_data/superadmin_master_data_components/SuperadminMasterDataFormModal.tsx` | `superadmin_master_data/master_data_catalog/components/SuperadminMasterDataFormModal.tsx` |
| `superadmin_master_data/superadmin_master_data_components/SuperadminMasterDataMain.tsx` | `superadmin_master_data/master_data_catalog/components/SuperadminMasterDataMain.tsx` |
| `superadmin_owners/[id]/SuperAdminOwnerProfile_components/SuperAdminOwnerProfileHeader.tsx` | `superadmin_owners/owners_detail/components/SuperAdminOwnerProfileHeader.tsx` |
| `superadmin_owners/[id]/SuperAdminOwnerProfile_components/SuperAdminOwnerProfileMain.tsx` | `superadmin_owners/owners_detail/components/SuperAdminOwnerProfileMain.tsx` |
| `superadmin_owners/[id]/SuperAdminOwnerProfile_components/SuperAdminOwnerProfileSidebar.tsx` | `superadmin_owners/owners_detail/components/SuperAdminOwnerProfileSidebar.tsx` |
| `superadmin_owners/[id]/SuperAdminOwnerProfile_hooks/SuperadminUseSuperAdminOwnerProfileActions.ts` | `superadmin_owners/owners_detail/hooks/SuperadminUseSuperAdminOwnerProfileActions.ts` |
| `superadmin_owners/[id]/SuperAdminOwnerProfile_hooks/SuperadminUseSuperAdminOwnerProfileData.ts` | `superadmin_owners/owners_detail/hooks/SuperadminUseSuperAdminOwnerProfileData.ts` |
| `superadmin_owners/[id]/loading.tsx` | `superadmin_owners/owners_detail/[id]/loading.tsx` |
| `superadmin_owners/[id]/page.tsx` | `superadmin_owners/owners_detail/[id]/page.tsx` |
| `superadmin_owners/config/superadmin_owners.navigation.url_config.ts` | `superadmin_owners/owners_directory/config/superadmin_owners_directory.url_config.ts` |
| `superadmin_owners/error.tsx` | `superadmin_owners/owners_directory/error.tsx` |
| `superadmin_owners/loading.tsx` | `superadmin_owners/owners_directory/loading.tsx` |
| `superadmin_owners/page.tsx` | `superadmin_owners/owners_directory/page.tsx` |
| `superadmin_owners/superadmin_owners_components/SuperAdminOwnersFilters.tsx` | `superadmin_owners/owners_directory/components/SuperAdminOwnersFilters.tsx` |
| `superadmin_owners/superadmin_owners_components/SuperAdminOwnersTable.tsx` | `superadmin_owners/owners_directory/components/SuperAdminOwnersTable.tsx` |
| `superadmin_owners/superadmin_owners_components/SuperadminOwnerManagementMain.tsx` | `superadmin_owners/owners_directory/components/SuperadminOwnerManagementMain.tsx` |
| `superadmin_owners/superadmin_owners_hooks/SuperadminUseSuperAdminOwnersData.ts` | `superadmin_owners/owners_directory/hooks/SuperadminUseSuperAdminOwnersData.ts` |
| `superadmin_owners/superadmin_owners_types/SuperAdminOwners.types.ts` | `superadmin_owners/owners_directory/types/SuperAdminOwners.types.ts` |
| `superadmin_owners/superadmin_owners_utils/SuperAdminOwners.constants.ts` | `superadmin_owners/owners_directory/utils/SuperAdminOwners.constants.ts` |
| `superadmin_owners/url_config.ts` | `superadmin_owners/owners_directory/config/superadmin_owners_directory.url_config.ts` |
| `superadmin_pgs/config/superadmin_pgs.navigation.url_config.ts` | `superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config.ts` |
| `superadmin_pgs/page.tsx` | `superadmin_properties/properties_portfolio/page.tsx` |
| `superadmin_pgs/superadmin_pgs_components/SuperadminPGManagementMain.tsx` | `superadmin_properties/properties_portfolio/components/SuperadminPGManagementMain.tsx` |
| `superadmin_plans/config/superadmin_plans.navigation.url_config.ts` | `superadmin_plans/plans_subscriptions/config/superadmin_plans_subscriptions.url_config.ts` |
| `superadmin_plans/error.tsx` | `superadmin_plans/plans_subscriptions/error.tsx` |
| `superadmin_plans/loading.tsx` | `superadmin_plans/plans_subscriptions/loading.tsx` |
| `superadmin_plans/page.tsx` | `superadmin_plans/plans_subscriptions/page.tsx` |
| `superadmin_plans/superadmin_plans_components/SuperAdminPlansCard.tsx` | `superadmin_plans/plans_subscriptions/components/SuperAdminPlansCard.tsx` |
| `superadmin_plans/superadmin_plans_components/SuperAdminPlansEditModal.tsx` | `superadmin_plans/plans_subscriptions/components/SuperAdminPlansEditModal.tsx` |
| `superadmin_plans/superadmin_plans_components/SuperAdminPlansGrid.tsx` | `superadmin_plans/plans_subscriptions/components/SuperAdminPlansGrid.tsx` |
| `superadmin_plans/superadmin_plans_components/SuperAdminPlansHeader.tsx` | `superadmin_plans/plans_subscriptions/components/SuperAdminPlansHeader.tsx` |
| `superadmin_plans/superadmin_plans_components/SuperadminSubscriptionPlansMain.tsx` | `superadmin_plans/plans_subscriptions/components/SuperadminSubscriptionPlansMain.tsx` |
| `superadmin_plans/superadmin_plans_hooks/SuperadminUseSuperAdminPlansActions.ts` | `superadmin_plans/plans_subscriptions/hooks/SuperadminUseSuperAdminPlansActions.ts` |
| `superadmin_plans/superadmin_plans_hooks/SuperadminUseSuperAdminPlansData.ts` | `superadmin_plans/plans_subscriptions/hooks/SuperadminUseSuperAdminPlansData.ts` |
| `superadmin_plans/superadmin_plans_types/SuperAdminPlans.types.ts` | `superadmin_plans/plans_subscriptions/types/SuperAdminPlans.types.ts` |
| `superadmin_plans/url_config.ts` | `superadmin_plans/plans_subscriptions/config/superadmin_plans_subscriptions.url_config.ts` |
| `superadmin_profile/config/superadmin_profile.navigation.url_config.ts` | `superadmin_profile/profile_account/config/superadmin_profile_account.url_config.ts` |
| `superadmin_profile/page.tsx` | `superadmin_profile/profile_account/page.tsx` |
| `superadmin_profile/superadmin_profile_components/SuperadminProfileMain.tsx` | `superadmin_profile/profile_account/components/SuperadminProfileMain.tsx` |
| `superadmin_settings/config/superadmin_settings.navigation.url_config.ts` | `superadmin_settings/settings_configuration/config/superadmin_settings_configuration.url_config.ts` |
| `superadmin_settings/error.tsx` | `superadmin_settings/settings_configuration/error.tsx` |
| `superadmin_settings/loading.tsx` | `superadmin_settings/settings_configuration/loading.tsx` |
| `superadmin_settings/page.tsx` | `superadmin_settings/settings_configuration/page.tsx` |
| `superadmin_settings/superadmin_settings_components/SuperAdminSettingsDataSync.tsx` | `superadmin_settings/settings_configuration/components/SuperAdminSettingsDataSync.tsx` |
| `superadmin_settings/superadmin_settings_components/SuperAdminSettingsForm.tsx` | `superadmin_settings/settings_configuration/components/SuperAdminSettingsForm.tsx` |
| `superadmin_settings/superadmin_settings_components/SuperAdminSettingsHeader.tsx` | `superadmin_settings/settings_configuration/components/SuperAdminSettingsHeader.tsx` |
| `superadmin_settings/superadmin_settings_components/SuperadminGlobalConfigMain.tsx` | `superadmin_settings/settings_configuration/components/SuperadminGlobalConfigMain.tsx` |
| `superadmin_settings/superadmin_settings_hooks/SuperadminUseSuperAdminSettingsData.ts` | `superadmin_settings/settings_configuration/hooks/SuperadminUseSuperAdminSettingsData.ts` |
| `superadmin_settings/superadmin_settings_hooks/SuperadminUseSuperAdminSettingsDataSync.ts` | `superadmin_settings/settings_configuration/hooks/SuperadminUseSuperAdminSettingsDataSync.ts` |
| `superadmin_settings/superadmin_settings_types/SuperAdminSettings.types.ts` | `superadmin_settings/settings_configuration/types/SuperAdminSettings.types.ts` |
| `superadmin_settings/url_config.ts` | `superadmin_settings/settings_configuration/config/superadmin_settings_configuration.url_config.ts` |
| `superadmin_system_management/config/superadmin_system_management.navigation.url_config.ts` | `superadmin_infrastructure/infrastructure_health/config/superadmin_infrastructure_health.url_config.ts` |
| `superadmin_system_management/page.tsx` | `superadmin_infrastructure/infrastructure_health/page.tsx` |
| `superadmin_system_management/superadmin_system_management_components/SuperadminSystemManagementMain.tsx` | `superadmin_infrastructure/infrastructure_health/components/SuperadminSystemManagementMain.tsx` |
| `superadmin_tickets/config/superadmin_tickets.navigation.url_config.ts` | `superadmin_tickets/tickets_helpdesk/config/superadmin_tickets_helpdesk.url_config.ts` |
| `superadmin_tickets/error.tsx` | `superadmin_tickets/tickets_helpdesk/error.tsx` |
| `superadmin_tickets/loading.tsx` | `superadmin_tickets/tickets_helpdesk/loading.tsx` |
| `superadmin_tickets/page.tsx` | `superadmin_tickets/tickets_helpdesk/page.tsx` |
| `superadmin_tickets/superadmin_tickets_components/SuperAdminTicketsCreateModal.tsx` | `superadmin_tickets/tickets_helpdesk/components/SuperAdminTicketsCreateModal.tsx` |
| `superadmin_tickets/superadmin_tickets_components/SuperAdminTicketsHeader.tsx` | `superadmin_tickets/tickets_helpdesk/components/SuperAdminTicketsHeader.tsx` |
| `superadmin_tickets/superadmin_tickets_components/SuperAdminTicketsTable.tsx` | `superadmin_tickets/tickets_helpdesk/components/SuperAdminTicketsTable.tsx` |
| `superadmin_tickets/superadmin_tickets_components/SuperadminSupportHelpdeskMain.tsx` | `superadmin_tickets/tickets_helpdesk/components/SuperadminSupportHelpdeskMain.tsx` |
| `superadmin_tickets/superadmin_tickets_hooks/SuperadminUseSuperAdminTicketsActions.ts` | `superadmin_tickets/tickets_helpdesk/hooks/SuperadminUseSuperAdminTicketsActions.ts` |
| `superadmin_tickets/superadmin_tickets_hooks/SuperadminUseSuperAdminTicketsData.ts` | `superadmin_tickets/tickets_helpdesk/hooks/SuperadminUseSuperAdminTicketsData.ts` |
| `superadmin_tickets/superadmin_tickets_types/SuperAdminTickets.types.ts` | `superadmin_tickets/tickets_helpdesk/types/SuperAdminTickets.types.ts` |
| `superadmin_tickets/superadmin_tickets_utils/SuperAdminTickets.constants.ts` | `superadmin_tickets/tickets_helpdesk/utils/SuperAdminTickets.constants.ts` |
| `superadmin_tickets/url_config.ts` | `superadmin_tickets/tickets_helpdesk/config/superadmin_tickets_helpdesk.url_config.ts` |
| `superadmin_users/config/superadmin_users.navigation.url_config.ts` | `superadmin_users/users_directory/config/superadmin_users_directory.url_config.ts` |
| `superadmin_users/page.tsx` | `superadmin_users/users_directory/page.tsx` |
| `superadmin_users/superadmin_users_components/SuperadminUserManagementMain.tsx` | `superadmin_users/users_directory/components/SuperadminUserManagementMain.tsx` |

The former context folder contained only .gitkeep. Its removal eliminates an empty directory, not a feature. Central mock data was split into six original export families plus module-local copies when consumed by a separate capability. No business endpoint has been fabricated.

## Verification commands
```sh
npm ci
npx tsc --noEmit
npm run test -- src/app/frontend_superadmin/superadmin_navigation/tests
npm run lint
npm run build
```

CI currently runs on main pushes and pull requests targeting main, not a direct review branch push. Local Git clone failed DNS resolution in the working environment. Runtime, build, browser and standalone verification remain NOT_VERIFIED / DEFERRED_TO_HOST_RUNTIME. Do not merge this partial checkpoint as a completed release.


## Phase 2 route integration

- `superadmin_billing?tab=invoices` and `billing_transactions?tab=invoices` redirect to `billing_invoices`; similarly refunds to `billing_refunds`.
- `superadmin_data_governance?tab=duplicates` and `data_governance_records?tab=duplicates` redirect to `data_governance_duplicates`.
- `superadmin_properties?tab=add` and `properties_portfolio?tab=add` redirect to `properties_onboarding`.
- Other query parameters are retained by these dispatchers. Existing generic record views remain available, and local preview views are exposed through explicit view links. Source-level only; verify direct navigation, back/forward, redirects, old aliases and actual host runtime.
- Four new candidates are previews, not live services; see qualification matrix and per-capability docs. Existing security and contract gaps remain open. Do not merge before host and contract verification.


## Remaining Phase 2 repair

Existing routes retained. New local preview harnesses for invoices, refunds, duplicate review and onboarding expose a `mount...Harness(container)` bootstrap under `tests/harness/bootstrap.ts`; invoke in a compatible test host with installed framework libraries and the documented `@/` alias. These are not a verified standalone production build. Onboarding cancel is injected into the preview; Next.js wrapper resolves source-backed route. No actual server endpoint invented. See current repair ledger for remaining host and contract gaps. All tests unexecuted in current environment.


## Batch 6 cumulative static checkpoint — 2026-12-07

See [PHASE_2_BATCH_6_FINAL_STATIC_AUDIT.md](./PHASE_2_BATCH_6_FINAL_STATIC_AUDIT.md). Source checkpoint `9c33be7a5e7d6e3fc07c44df58763bb0aca5dcd5`. Four source commits, 24 changed paths, 22 TS/TSX files read back, 67 resolved literal repository imports, no deleted paths. 26/26 physical routes, capability counts (5–14), documentation trios, URL configs, host-stub files, preview harnesses and tests present; all 26 API maps empty pending verified contracts. 585 tracked role paths at source checkpoint. Unsafe legacy browser-wide backup/restore and plaintext password mutation contained; demo session shape validated; ten workspace tab inputs normalized. No main write or runtime execution. Batches 1–6 bounded checkpoints delivered; full Phase 2 acceptance still not certified: P0 storage/auth/tenant findings, G2/G4/G5, full source compliance and Definition of Done remain open. This is the current disposition; historical measurements remain evidence at their own commits.


## Residual Batch 7 checkpoint

Source commit `da9b7700df98360b471a98b6450f020a8c56bdf8`; see PHASE_2_BATCH_REPAIR_LEDGER.md for two source commits, 16 changed paths, 14 source readbacks, 31 resolved literal imports and retained host boundaries. Owner request payload integrity, dashboard fixture references, and existing adapter validation repaired. Four regression tests authored, not executed. No outside-role writes; inbound Owner dependencies and external contracts remain unresolved. Phase 2 partial source/contract disposition remains unchanged.


## Residual Batch 8 checkpoint

Source commit `a49c54775657b5e7b6dfce1ce2a6971aa74016f4`. See PHASE_2_BATCH_REPAIR_LEDGER.md for 16 archive repairs, catalog native dialog/useConfirm flow, 3 validated local action boundaries, 4 new regression files, 35 source readbacks and 34 resolved literal imports. Measured G3 range 5–15 across 26 capabilities; full source compliance, duplicate semantic reconciliation, global token contract, RHF coverage, server/tenant and standalone contracts remain open. No source outside Superadmin changed, no runtime execution.


## Residual Batch 9 checkpoint

Source commit `137c7fe71f3d0a78ace13e6febce11f556cf3487`. See PHASE_2_BATCH_REPAIR_LEDGER.md for onboarding RHF migration, 14 active preview component repairs, six expanded test files, 23 changed TS/TSX readbacks and 30 resolved literal repository imports. Physical tree: 600 tracked role files, 449 TS paths, 53 test files; no source additions/deletions. Remaining source compliance and contract gaps remain open; no unconditional Phase 2 approval or runtime execution.


## Residual Batch 10 checkpoint

Source commit `fb098b1bdb69e345772ed318dd680d01a098836c`. See PHASE_2_BATCH_REPAIR_LEDGER.md for seven source commits, 40 source readbacks, 56 resolved literal repository imports, six new test files and 26 capability groups (5–15 measured business files). Legacy fixture hooks, analytics references, aggregate read containment, owner entitlement unknown state and three RHF form migrations are delivered. Existing live-service contracts remain missing; no full Phase 2 acceptance or runtime execution.


## Residual Batch 11 checkpoint

Source commit `2ef2f50aa920ab1b3421e9ae3fe17300b5e355e2`. See PHASE_2_BATCH_REPAIR_LEDGER.md for login RHF/Zod migration, strict local plan/settings patch validation, seven source readbacks and 16 resolved literal repository import occurrences. One new test source file and two existing test files expanded; none executed. 611 tracked role files, 460 TS/TSX/declaration paths, 60 test files. Browser credential/session/business storage, inbound external callers, server authorization and backend contracts remain open. No full Phase 2 acceptance or runtime execution.


## Residual Batch 12 checkpoint

Source checkpoint `a6b8510a3f219454b91423acaf4afd4d352e4c5c`. See PHASE_2_BATCH_REPAIR_LEDGER.md for demonstration-session subscription and role visibility repair, legacy owner request/ticket deletion guards, pricing draft validation, 13 source readbacks and 41 resolved literal repository import occurrences. 615 tracked role files, 464 TS/TSX/declaration paths, 62 test source files; measured G3 range 5–15 across 26 capabilities. No server authorization or tenant-isolation claim, no runtime execution; Phase 2 remains partial.


## Residual Batch 13 checkpoint

Source checkpoint `3323c303057e1ce4ea957c046c65834dc2624270`. See PHASE_2_BATCH_REPAIR_LEDGER.md for identity-keyed role query cache lifetime, demo login role restriction, plan/settings soft-deletion and local audit metadata integrity; 11 source readbacks, 37 resolved literal repository import occurrences. 618 tracked role files, 467 TS/TSX/declaration paths, 64 test source files; 26 measured capability groups, G3 range 5–15. No server authorization or tenant isolation claim. Runtime/build excluded, full Phase 2 acceptance remains open.


## Final consolidated Batch 16 — current checkpoint

**CONSOLIDATED_PLAN_DELIVERED / STATIC_HANDOFF_READY / FULL_PHASE_2_ACCEPTANCE_BLOCKED.** See [PHASE_2_FINAL_CONSOLIDATED_HANDOFF.md](PHASE_2_FINAL_CONSOLIDATED_HANDOFF.md) for the current 26-row matrix, actual source checks, historical path inventory and unresolved acceptance conditions. Source commit `d77da1d929d74cd972a4b836c8f2d4dc444b71ce`, tree `a4429506da0f8508511ef8258bd670777a00ee8f`. 631 role files, 480 TS/TSX/declaration paths, 66 test files; 26 candidate groups, 5–16 business files. G1 physical routes and G3 size pass; G2 provisional, G4 partial, G5 contract missing. 26 URL configs and preview harnesses, 31 contract files read; 26 API maps empty. Prior tables and findings are historical, not current status. No runtime/build/test execution or full semantic equivalence certification. No next repair batch is opened by this report.


## Phase 3 Batch 4 — conditional integration handoff

Source candidate `40cc75a97a9ebff55f74839c336edaad86e56875`; no route removed, valid aliases retained. Repeated view query now suppresses ambiguous tab in role-host resolver. Invoice/refund details and tables repaired without live financial actions. See `PHASE_3_FINAL_STATIC_HANDOFF.md` for exact static evidence, remaining source work and outside-role integration blockers (generic login, public owner request and proxy). Host verification required when permitted: install/typecheck/lint/RTL/Playwright, source security/contract tests, real token and responsive/WCAG verification, authoritative server authentication and tenant lifecycle checks. These commands/tests have NOT been run. No release or merge.


## Phase 4 Batch 1 — production containment handoff

The role-owned legacy demo login/storage adapters now fail closed in production and non-browser storage operations. The role client guard renders an unavailable-service notice in production rather than accepting stored demo identities. Development/test preview flows remain available for synthetic data. This is NOT server route authorization, and a Next server child may still render fixture output before client gating; host and backend enforcement remain required. Generic login, proxy, public request producer, shared storage and host theme remain outside approved write scope. See PHASE_4_PROGRESS.md. No install/build/test/CI executed.


## Phase 4 Batch 2 — UI and locale preparation

All 26 capability entry surfaces have scoped source-backed UI repairs and an inspected-entry theme inventory. Audit view is split into four owning panels. Financial scroll regions have accessible names and sticky primary identifiers. Co-located English/Hindi seed catalogs are prepared but unconsumed: next-intl integration, full externalization and host theme parity remain blocked or incomplete. See `PHASE_4_BATCH_2_STATIC_HANDOFF.md`. No shared stylesheet/package changes, backend contract invention, or runtime execution. Preserve Batch 1 production containment.


## Phase 4 Batch 3 — API and lifecycle readiness

Each capability owns a reserved query-key registry requiring explicit verified host scope, a safe render-error fallback and a contract-readiness entry in its feature map. Five local legacy record adapters now validate read collections and active records, reject duplicates before selecting mutations, and retain production containment. Five existing local fixture selectors have own scenario registry; no real HTTP or MSW transport is connected. All 26 API maps remain empty. See `PHASE_4_BATCH_3_STATIC_HANDOFF.md` for exact evidence, compatibility alias, source test additions and host/backend blockers. Shared seed, legacy envelope and token handling remain outside scope. No runtime execution or release.


## Phase 4 Batch 4 — final bounded cumulative checkpoint

See `PHASE_4_FINAL_CUMULATIVE_COMPLIANCE_REPORT.md` for exact source candidate, all 26 capability rows, fresh physical route/config/harness evidence, original 14-gate disposition, source/host/backend blockers and deferred execution. 62 source paths repaired, 32 new regression cases authored but not executed. All four planned Phase 4 batches delivered bounded checkpoints; final status REPAIR_REQUIRED / FINAL_RELEASE_BLOCKED. Prior findings retained. No unconditional release freeze, runtime pass, fabricated contracts, or main merge.


## Closure A1 checkpoint
See [CLOSURE_A1_ARCHITECTURE_REPORT.md](CLOSURE_A1_ARCHITECTURE_REPORT.md), [source coverage](CLOSURE_A1_SOURCE_COVERAGE.tsv) and [dependency edges](CLOSURE_A1_DEPENDENCY_EDGES.tsv). All 593 baseline source paths have hash-backed lexical evidence; 609 candidate source paths, 30 mapped moves, 152 changed/new source blobs read back. All 26 preview harnesses have owning literal repository closure. Full semantic compliance, runtime, external inbound coverage and backend contracts remain unverified. No release authorization.

## Closure A3 — cumulative checkpoint (supersedes historical counts)

Approved baseline: `7035324dd12f974e32452e3ad3aae80348fa9987`. See [CLOSURE_A3_FINAL_CUMULATIVE_REPORT.md](CLOSURE_A3_FINAL_CUMULATIVE_REPORT.md) and the associated A3 ledgers for current evidence. All 26 capability feature maps refreshed. No new route or configuration changes; historical alias mappings remain in force. All 610 TS/TSX source paths have cumulative hash-backed lexical or targeted evidence, including 329 freshly inspected previously inventory-only sources and 281 reconciled A2 UI/utility/new component sources. All 52 locale files retained, with a four-key paired addition for onboarding. No compiler, lint, build, runner or runtime validation executed.

| Capability | Physical route | Business source files | Test source paths | API |
|---|---|---:|---:|---|
| `superadmin_affiliates/affiliates_partners` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_analytics/analytics_reports` | `page.tsx` | 16 | 4 | CONTRACT_MISSING |
| `superadmin_audit/audit_logs` | `page.tsx` | 15 | 4 | CONTRACT_MISSING |
| `superadmin_backups/backups_recovery` | `page.tsx` | 9 | 3 | CONTRACT_MISSING |
| `superadmin_billing/billing_invoices` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_billing/billing_refunds` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_billing/billing_transactions` | `page.tsx` | 7 | 4 | CONTRACT_MISSING |
| `superadmin_communication/communication_announcements` | `page.tsx` | 8 | 3 | CONTRACT_MISSING |
| `superadmin_dashboard/dashboard_overview` | `page.tsx` | 13 | 5 | CONTRACT_MISSING |
| `superadmin_data_governance/data_governance_duplicates` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_data_governance/data_governance_records` | `page.tsx` | 7 | 3 | CONTRACT_MISSING |
| `superadmin_feature_flags/feature_flags_controls` | `page.tsx` | 12 | 4 | CONTRACT_MISSING |
| `superadmin_infrastructure/infrastructure_health` | `page.tsx` | 8 | 3 | CONTRACT_MISSING |
| `superadmin_integrations/integrations_providers` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_login/login_authentication` | `page.tsx` | 10 | 5 | CONTRACT_MISSING |
| `superadmin_marketing/marketing_leads` | `page.tsx` | 6 | 4 | CONTRACT_MISSING |
| `superadmin_master_data/master_data_catalog` | `page.tsx` | 10 | 3 | CONTRACT_MISSING |
| `superadmin_owners/owners_detail` | `[id]/page.tsx` | 9 | 5 | CONTRACT_MISSING |
| `superadmin_owners/owners_directory` | `page.tsx` | 20 | 6 | CONTRACT_MISSING |
| `superadmin_plans/plans_subscriptions` | `page.tsx` | 18 | 6 | CONTRACT_MISSING |
| `superadmin_profile/profile_account` | `page.tsx` | 7 | 4 | CONTRACT_MISSING |
| `superadmin_properties/properties_onboarding` | `page.tsx` | 8 | 4 | CONTRACT_MISSING |
| `superadmin_properties/properties_portfolio` | `page.tsx` | 13 | 5 | CONTRACT_MISSING |
| `superadmin_settings/settings_configuration` | `page.tsx` | 18 | 7 | CONTRACT_MISSING |
| `superadmin_tickets/tickets_helpdesk` | `page.tsx` | 16 | 8 | CONTRACT_MISSING |
| `superadmin_users/users_directory` | `page.tsx` | 8 | 4 | CONTRACT_MISSING |

The prior 18 entry-page style-only changes are preserved. All 26 API maps remain empty. Backend contracts, authorization, host theme and locale wiring, real transport/MSW, canonical host router dirty-state guard, shared storage, and mirrored Playwright tests remain unresolved. The required top-level playwright_E2E path is outside the approved write boundary; do not relocate system E2E into this role. No release approval.

### Host verification handoff

After explicit approval for host work and a configured environment, provide actual endpoint/DTO/auth/tenant/permission contracts, implement canonical shared theme, locale and toast/router infrastructure, eliminate production browser business persistence, reconcile inbound owner-role adapters, add mirrored critical Playwright tests, and run the repository's authorized typecheck, lint, unit/integration, E2E, responsive, accessibility and production build gates. These are future host responsibilities, not commands executed or passed in A3. Do not enable the blocked workflows based only on this checkpoint.

## Closure A4 — residual source handoff

A4 approved parent `55a32b5e610b16445ad2af83a88a27064cf347a9`; source candidate tree `b3b34515dc72ccf0a6e42b84ebd52590e46f75a8`. A4 changes 33 source/catalog paths across 11 capabilities (29 TS/TSX paths including six existing tests and three new local utilities; four catalogs); all 26 capabilities retain their A3 path evidence. 662 inherited baseline source/catalog rows reconciled with zero mismatch, 665 candidate rows, no route/config/contract changes, no path deletions or outside-role changes. See CLOSURE_A4_RESIDUAL_SOURCE_REPORT.md, CLOSURE_A4_SOURCE_COVERAGE.tsv and CLOSURE_A4_CAPABILITY_COVERAGE.tsv. No runtime verification. Historical findings remain open unless explicitly superseded. Owner Directory has 21 business source paths, one above target; do not certify Gate 3 for it. Release remains blocked.

## Closure A5/A6 — combined residual static handoff

Approved parent `ed5ff607296062c2e977ca673751b23d4a819178`. Fifty source/catalog paths across 13 capabilities changed; 161/161 capability component TSX files freshly read for a bounded lexical sweep. All 665 A4 source/catalog hashes reconciled, 666 candidate source/catalog paths recorded, 26 capability rows; zero detected missing literal repository aliases or explicit any/TS suppressions in the 50 changed candidate files. Sixteen changed catalogs are eight matching EN/HI pairs. No runtime tests, build, compiler, dependency installation, or E2E execution. Refer to CLOSURE_A5_A6_FINAL_STATIC_HANDOFF.md for the remaining source defects, host scope and missing backend authority. No final release certification.
