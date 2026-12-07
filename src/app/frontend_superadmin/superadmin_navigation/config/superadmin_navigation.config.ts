import { SUPERADMIN_BILLING_INVOICES_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/config/superadmin_billing_invoices.url_config';
import { SUPERADMIN_BILLING_REFUNDS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/config/superadmin_billing_refunds.url_config';
import { SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/config/superadmin_properties_onboarding.url_config';
import { SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/config/superadmin_data_governance_duplicates.url_config';
// RESPONSIBILITY: Role navigation metadata, consuming only feature route contracts.
import { LayoutDashboard, BarChart3, Building2, Shield, Users, Package, CreditCard, Database, Ticket, MessageSquare, Server, ToggleLeft, ShieldCheck, Settings } from 'lucide-react';
import type { SuperadminNavigationGroup } from '@/app/frontend_superadmin/superadmin_navigation/types/SuperadminNavigation.types';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';
import { SUPERADMIN_ANALYTICS_REPORTS_ROUTES } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/config/superadmin_analytics_reports.url_config';
import { SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import { SUPERADMIN_OWNERS_DIRECTORY_ROUTES } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/config/superadmin_owners_directory.url_config';
import { SUPERADMIN_USERS_DIRECTORY_ROUTES } from '@/app/frontend_superadmin/superadmin_users/users_directory/config/superadmin_users_directory.url_config';
import { SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/config/superadmin_plans_subscriptions.url_config';
import { SUPERADMIN_BILLING_TRANSACTIONS_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/billing_transactions/config/superadmin_billing_transactions.url_config';
import { SUPERADMIN_MASTER_DATA_CATALOG_ROUTES } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/config/superadmin_master_data_catalog.url_config';
import { SUPERADMIN_TICKETS_HELPDESK_ROUTES } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/config/superadmin_tickets_helpdesk.url_config';
import { SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/config/superadmin_communication_announcements.url_config';
import { SUPERADMIN_MARKETING_LEADS_ROUTES } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/config/superadmin_marketing_leads.url_config';
import { SUPERADMIN_AFFILIATES_PARTNERS_ROUTES } from '@/app/frontend_superadmin/superadmin_affiliates/affiliates_partners/config/superadmin_affiliates_partners.url_config';
import { SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/config/superadmin_integrations_providers.url_config';
import { SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/config/superadmin_feature_flags_controls.url_config';
import { SUPERADMIN_AUDIT_LOGS_ROUTES } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/config/superadmin_audit_logs.url_config';
import { SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/config/superadmin_settings_configuration.url_config';
import { SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES } from '@/app/frontend_superadmin/superadmin_infrastructure/infrastructure_health/config/superadmin_infrastructure_health.url_config';
import { SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/config/superadmin_data_governance_records.url_config';
import { SUPERADMIN_BACKUPS_RECOVERY_ROUTES } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/config/superadmin_backups_recovery.url_config';
import { SUPERADMIN_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_superadmin/superadmin_profile/profile_account/config/superadmin_profile_account.url_config';
export const superadminNavigationGroups: readonly SuperadminNavigationGroup[] = [
    {
      label: 'OVERVIEW',
      items: [
        { key: 'dashboard', name: 'Executive Dashboard', href: SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.root, icon: LayoutDashboard },
        { key: 'analytics', name: 'Intelligence & Analytics', href: SUPERADMIN_ANALYTICS_REPORTS_ROUTES.root, icon: BarChart3 },
      ]
    },
    {
      label: 'ORGANIZATION MANAGEMENT',
      items: [
        { 
          key: 'pgs', 
          name: 'Property Portfolio', 
          href: SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.root, 
          icon: Building2,
          subItems: [
            { key: 'pgs_pending', name: 'Pending Onboarding', href: SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.pending },
            { key: 'pgs_suspended', name: 'Suspended Accounts', href: SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.suspended },
            { key: 'pgs_archived', name: 'Archived Entities', href: SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.archived },
            { key: 'pgs_add', name: 'Onboard Property', href: SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.root }
          ]
        },
        { 
          key: 'owners', 
          name: 'Access & Roles', 
          href: SUPERADMIN_OWNERS_DIRECTORY_ROUTES.root, 
          icon: Shield,
          subItems: [
            { key: 'owners_pending', name: 'Approval Queue', href: SUPERADMIN_OWNERS_DIRECTORY_ROUTES.pending },
            { key: 'owners_create', name: 'Provision Administrator', href: SUPERADMIN_OWNERS_DIRECTORY_ROUTES.create },
            { key: 'owners_permissions', name: 'Role-Based Access (RBAC)', href: SUPERADMIN_OWNERS_DIRECTORY_ROUTES.permissions }
          ]
        },
        { 
          key: 'users', 
          name: 'Identity Management', 
          href: SUPERADMIN_USERS_DIRECTORY_ROUTES.root, 
          icon: Users,
          subItems: [
            { key: 'users_students', name: 'Tenants / Residents', href: SUPERADMIN_USERS_DIRECTORY_ROUTES.students },
            { key: 'users_managers', name: 'Property Managers', href: SUPERADMIN_USERS_DIRECTORY_ROUTES.managers },
            { key: 'users_cooks', name: 'Facility Staff', href: SUPERADMIN_USERS_DIRECTORY_ROUTES.cooks },
            { key: 'users_pending', name: 'Pending Verification', href: SUPERADMIN_USERS_DIRECTORY_ROUTES.pending },
            { key: 'users_suspended', name: 'Restricted Accounts', href: SUPERADMIN_USERS_DIRECTORY_ROUTES.suspended },
          ]
        },
      ]
    },
    {
      label: 'COMMERCE & BILLING',
      items: [
        { 
          key: 'plans', 
          name: 'Subscription Plans', 
          href: SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES.root, 
          icon: Package,
          subItems: [
            { key: 'plans_subscriptions', name: 'Active Subscriptions', href: SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES.subscriptions },
            { key: 'plans_workflow', name: 'Automated Workflows', href: SUPERADMIN_PLANS_SUBSCRIPTIONS_ROUTES.workflow }
          ]
        },
        { 
          key: 'billing', 
          name: 'Financial Operations', 
          href: SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.root, 
          icon: CreditCard,
          subItems: [
            { key: 'billing_transactions', name: 'Transaction Ledger', href: SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.transactions },
            { key: 'billing_invoices', name: 'Invoices', href: SUPERADMIN_BILLING_INVOICES_ROUTES.root },
            { key: 'billing_refunds', name: 'Refunds', href: SUPERADMIN_BILLING_REFUNDS_ROUTES.root },
            { key: 'billing_settlements', name: 'Settlement Reports', href: SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.settlements },
            { key: 'billing_gateways', name: 'Payment Gateways Config', href: SUPERADMIN_BILLING_TRANSACTIONS_ROUTES.gateways }
          ]
        },
        { 
          key: 'masterData', 
          name: 'Master Data Config', 
          href: SUPERADMIN_MASTER_DATA_CATALOG_ROUTES.root, 
          icon: Database,
          subItems: [
            { key: 'master_roomTypes', name: 'Room Inventories', href: SUPERADMIN_MASTER_DATA_CATALOG_ROUTES.roomTypes },
            { key: 'master_bedTypes', name: 'Bed Configurations', href: SUPERADMIN_MASTER_DATA_CATALOG_ROUTES.bedTypes },
            { key: 'master_facilities', name: 'Facility Amenities', href: SUPERADMIN_MASTER_DATA_CATALOG_ROUTES.facilities }
          ]
        },
      ]
    },
    {
      label: 'SUPPORT & OPERATIONS',
      items: [
        { key: 'tickets', name: 'Helpdesk & Support', href: SUPERADMIN_TICKETS_HELPDESK_ROUTES.root, icon: Ticket },
        { key: 'communication', name: 'Communications Hub', href: SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES.root, icon: MessageSquare },
        { key: 'marketing', name: 'Marketing & Leads', href: SUPERADMIN_MARKETING_LEADS_ROUTES.root, icon: BarChart3 },
        { key: 'affiliates', name: 'Affiliates Program', href: SUPERADMIN_AFFILIATES_PARTNERS_ROUTES.root, icon: Users },
      ]
    },
    {
      label: 'DEVELOPER & API',
      items: [
        { key: 'integrations', name: 'API & Integrations', href: SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES.root, icon: Server },
      ]
    },
    {
      label: 'SYSTEM & COMPLIANCE',
      items: [
        { key: 'featureFlags', name: 'Feature Toggles', href: SUPERADMIN_FEATURE_FLAGS_CONTROLS_ROUTES.root, icon: ToggleLeft },
        { key: 'auditLogs', name: 'Audit & Compliance Logs', href: SUPERADMIN_AUDIT_LOGS_ROUTES.root, icon: ShieldCheck },
        { key: 'settings', name: 'Environment Settings', href: SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES.root, icon: Settings },
        { key: 'systemManagement', name: 'Infrastructure Health', href: SUPERADMIN_INFRASTRUCTURE_HEALTH_ROUTES.root, icon: Server },
        { key: 'dataManagement', name: 'Data Governance', href: SUPERADMIN_DATA_GOVERNANCE_RECORDS_ROUTES.root, icon: Database, subItems: [{key:'data_duplicates',name:'Duplicate Management',href:SUPERADMIN_DATA_GOVERNANCE_DUPLICATES_ROUTES.root}] },
        { key: 'backups', name: 'Disaster Recovery', href: SUPERADMIN_BACKUPS_RECOVERY_ROUTES.root, icon: Database },
      ]
    }
  ];
export const superadminNavigationProfileHref = SUPERADMIN_PROFILE_ACCOUNT_ROUTES.root;
export const superadminNavigationSupportHref = SUPERADMIN_TICKETS_HELPDESK_ROUTES.root;
export const superadminNavigationAuditHref = SUPERADMIN_AUDIT_LOGS_ROUTES.root;
export const superadminNavigationCommunicationHref = SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES.root;
export const superadminNavigationItems = superadminNavigationGroups.flatMap(group => group.items);
