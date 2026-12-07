// RESPONSIBILITY: Role navigation metadata, consuming only feature route contracts.
import { LayoutDashboard, BarChart3, Building2, Shield, Users, Package, CreditCard, Database, Ticket, MessageSquare, Server, ToggleLeft, ShieldCheck, Settings } from 'lucide-react';
import type { SuperadminNavigationGroup } from '@/app/frontend_superadmin/superadmin_navigation/types/SuperadminNavigation.types';
import { SUPERADMIN_DASHBOARD_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/config/superadmin_dashboard.navigation.url_config';
import { SUPERADMIN_ANALYTICS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_analytics/config/superadmin_analytics.navigation.url_config';
import { SUPERADMIN_PGS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_pgs/config/superadmin_pgs.navigation.url_config';
import { SUPERADMIN_OWNERS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_owners/config/superadmin_owners.navigation.url_config';
import { SUPERADMIN_USERS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_users/config/superadmin_users.navigation.url_config';
import { SUPERADMIN_PLANS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_plans/config/superadmin_plans.navigation.url_config';
import { SUPERADMIN_BILLING_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_billing/config/superadmin_billing.navigation.url_config';
import { SUPERADMIN_MASTER_DATA_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_master_data/config/superadmin_master_data.navigation.url_config';
import { SUPERADMIN_TICKETS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_tickets/config/superadmin_tickets.navigation.url_config';
import { SUPERADMIN_COMMUNICATION_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_communication/config/superadmin_communication.navigation.url_config';
import { SUPERADMIN_MARKETING_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_marketing/config/superadmin_marketing.navigation.url_config';
import { SUPERADMIN_AFFILIATES_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_affiliates/config/superadmin_affiliates.navigation.url_config';
import { SUPERADMIN_INTEGRATIONS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_integrations/config/superadmin_integrations.navigation.url_config';
import { SUPERADMIN_FEATURE_FLAGS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_feature_flags/config/superadmin_feature_flags.navigation.url_config';
import { SUPERADMIN_AUDIT_LOGS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_audit_logs/config/superadmin_audit_logs.navigation.url_config';
import { SUPERADMIN_SETTINGS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_settings/config/superadmin_settings.navigation.url_config';
import { SUPERADMIN_SYSTEM_MANAGEMENT_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_system_management/config/superadmin_system_management.navigation.url_config';
import { SUPERADMIN_DATA_MANAGEMENT_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_data_management/config/superadmin_data_management.navigation.url_config';
import { SUPERADMIN_BACKUPS_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_backups/config/superadmin_backups.navigation.url_config';
import { SUPERADMIN_PROFILE_NAV_ROUTES } from '@/app/frontend_superadmin/superadmin_profile/config/superadmin_profile.navigation.url_config';
export const superadminNavigationGroups: readonly SuperadminNavigationGroup[] = [
    {
      label: 'OVERVIEW',
      items: [
        { key: 'dashboard', name: 'Executive Dashboard', href: SUPERADMIN_DASHBOARD_NAV_ROUTES.root, icon: LayoutDashboard },
        { key: 'analytics', name: 'Intelligence & Analytics', href: SUPERADMIN_ANALYTICS_NAV_ROUTES.root, icon: BarChart3 },
      ]
    },
    {
      label: 'ORGANIZATION MANAGEMENT',
      items: [
        { 
          key: 'pgs', 
          name: 'Property Portfolio', 
          href: SUPERADMIN_PGS_NAV_ROUTES.root, 
          icon: Building2,
          subItems: [
            { key: 'pgs_pending', name: 'Pending Onboarding', href: SUPERADMIN_PGS_NAV_ROUTES.pending },
            { key: 'pgs_suspended', name: 'Suspended Accounts', href: SUPERADMIN_PGS_NAV_ROUTES.suspended },
            { key: 'pgs_archived', name: 'Archived Entities', href: SUPERADMIN_PGS_NAV_ROUTES.archived },
            { key: 'pgs_add', name: 'Onboard Property', href: SUPERADMIN_PGS_NAV_ROUTES.add }
          ]
        },
        { 
          key: 'owners', 
          name: 'Access & Roles', 
          href: SUPERADMIN_OWNERS_NAV_ROUTES.root, 
          icon: Shield,
          subItems: [
            { key: 'owners_pending', name: 'Approval Queue', href: SUPERADMIN_OWNERS_NAV_ROUTES.pending },
            { key: 'owners_create', name: 'Provision Administrator', href: SUPERADMIN_OWNERS_NAV_ROUTES.create },
            { key: 'owners_permissions', name: 'Role-Based Access (RBAC)', href: SUPERADMIN_OWNERS_NAV_ROUTES.permissions }
          ]
        },
        { 
          key: 'users', 
          name: 'Identity Management', 
          href: SUPERADMIN_USERS_NAV_ROUTES.root, 
          icon: Users,
          subItems: [
            { key: 'users_students', name: 'Tenants / Residents', href: SUPERADMIN_USERS_NAV_ROUTES.students },
            { key: 'users_managers', name: 'Property Managers', href: SUPERADMIN_USERS_NAV_ROUTES.managers },
            { key: 'users_cooks', name: 'Facility Staff', href: SUPERADMIN_USERS_NAV_ROUTES.cooks },
            { key: 'users_pending', name: 'Pending Verification', href: SUPERADMIN_USERS_NAV_ROUTES.pending },
            { key: 'users_suspended', name: 'Restricted Accounts', href: SUPERADMIN_USERS_NAV_ROUTES.suspended },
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
          href: SUPERADMIN_PLANS_NAV_ROUTES.root, 
          icon: Package,
          subItems: [
            { key: 'plans_subscriptions', name: 'Active Subscriptions', href: SUPERADMIN_PLANS_NAV_ROUTES.subscriptions },
            { key: 'plans_workflow', name: 'Automated Workflows', href: SUPERADMIN_PLANS_NAV_ROUTES.workflow }
          ]
        },
        { 
          key: 'billing', 
          name: 'Financial Operations', 
          href: SUPERADMIN_BILLING_NAV_ROUTES.root, 
          icon: CreditCard,
          subItems: [
            { key: 'billing_transactions', name: 'Transaction Ledger', href: SUPERADMIN_BILLING_NAV_ROUTES.transactions },
            { key: 'billing_settlements', name: 'Settlement Reports', href: SUPERADMIN_BILLING_NAV_ROUTES.settlements },
            { key: 'billing_gateways', name: 'Payment Gateways Config', href: SUPERADMIN_BILLING_NAV_ROUTES.gateways }
          ]
        },
        { 
          key: 'masterData', 
          name: 'Master Data Config', 
          href: SUPERADMIN_MASTER_DATA_NAV_ROUTES.root, 
          icon: Database,
          subItems: [
            { key: 'master_roomTypes', name: 'Room Inventories', href: SUPERADMIN_MASTER_DATA_NAV_ROUTES.roomTypes },
            { key: 'master_bedTypes', name: 'Bed Configurations', href: SUPERADMIN_MASTER_DATA_NAV_ROUTES.bedTypes },
            { key: 'master_facilities', name: 'Facility Amenities', href: SUPERADMIN_MASTER_DATA_NAV_ROUTES.facilities }
          ]
        },
      ]
    },
    {
      label: 'SUPPORT & OPERATIONS',
      items: [
        { key: 'tickets', name: 'Helpdesk & Support', href: SUPERADMIN_TICKETS_NAV_ROUTES.root, icon: Ticket },
        { key: 'communication', name: 'Communications Hub', href: SUPERADMIN_COMMUNICATION_NAV_ROUTES.root, icon: MessageSquare },
        { key: 'marketing', name: 'Marketing & Leads', href: SUPERADMIN_MARKETING_NAV_ROUTES.root, icon: BarChart3 },
        { key: 'affiliates', name: 'Affiliates Program', href: SUPERADMIN_AFFILIATES_NAV_ROUTES.root, icon: Users },
      ]
    },
    {
      label: 'DEVELOPER & API',
      items: [
        { key: 'integrations', name: 'API & Integrations', href: SUPERADMIN_INTEGRATIONS_NAV_ROUTES.root, icon: Server },
      ]
    },
    {
      label: 'SYSTEM & COMPLIANCE',
      items: [
        { key: 'featureFlags', name: 'Feature Toggles', href: SUPERADMIN_FEATURE_FLAGS_NAV_ROUTES.root, icon: ToggleLeft },
        { key: 'auditLogs', name: 'Audit & Compliance Logs', href: SUPERADMIN_AUDIT_LOGS_NAV_ROUTES.root, icon: ShieldCheck },
        { key: 'settings', name: 'Environment Settings', href: SUPERADMIN_SETTINGS_NAV_ROUTES.root, icon: Settings },
        { key: 'systemManagement', name: 'Infrastructure Health', href: SUPERADMIN_SYSTEM_MANAGEMENT_NAV_ROUTES.root, icon: Server },
        { key: 'dataManagement', name: 'Data Governance', href: SUPERADMIN_DATA_MANAGEMENT_NAV_ROUTES.root, icon: Database },
        { key: 'backups', name: 'Disaster Recovery', href: SUPERADMIN_BACKUPS_NAV_ROUTES.root, icon: Database },
      ]
    }
  ];
export const superadminNavigationProfileHref = SUPERADMIN_PROFILE_NAV_ROUTES.root;
export const superadminNavigationSupportHref = SUPERADMIN_TICKETS_NAV_ROUTES.root;
export const superadminNavigationAuditHref = SUPERADMIN_AUDIT_LOGS_NAV_ROUTES.root;
export const superadminNavigationCommunicationHref = SUPERADMIN_COMMUNICATION_NAV_ROUTES.root;
export const superadminNavigationItems = superadminNavigationGroups.flatMap(group => group.items);
