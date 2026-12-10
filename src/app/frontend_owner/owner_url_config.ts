// @ts-nocheck
// RESPONSIBILITY: Centralized URL configuration for the Owner module.

import { OWNER_SETTINGS_ROUTES } from '@/app/frontend_owner/owner_settings/owner_settings_url_config';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OWNER_AUDIT_ROUTES } from '@/app/frontend_owner/owner_audit/owner_audit_url_config';
import { OWNER_REPORTS_ROUTES } from '@/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_DOCUMENTS_ROUTES } from '@/app/frontend_owner/owner_documents/owner_documents_url_config';
import { OWNER_NOTICES_ROUTES } from '@/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_FOOD_ROUTES } from '@/app/frontend_owner/owner_food/owner_food_url_config';
import { OWNER_INVENTORY_ROUTES } from '@/app/frontend_owner/owner_inventory/owner_inventory_url_config';
import { OWNER_MAINTENANCE_ROUTES } from '@/app/frontend_owner/owner_maintenance/owner_maintenance_url_config';

export const OWNER_URLS = {
  // Routes
  DASHBOARD: '/owner/dashboard',
  PROPERTIES: '/owner/properties',
  PROPERTIES_CREATE: '/owner/properties/create',
  ROOMS: '/owner/rooms',
  STUDENTS: '/owner/students',
  TEAM: '/owner/team',
  TEAM_CREATE: '/owner/team/create',
  PAYROLL: '/owner/payroll',
  FINANCE: '/owner/finance',
  INVENTORY: OWNER_INVENTORY_ROUTES.page,
  MAINTENANCE: OWNER_MAINTENANCE_ROUTES.management,
  ATTENDANCE: '/owner/attendance',
  FOOD: OWNER_FOOD_ROUTES.planner,
  REPORTS: OWNER_REPORTS_ROUTES.businessIntelligence,
  COMPLAINTS: '/owner/complaints',
  NOTICES: OWNER_NOTICES_ROUTES.stored,
  DOCUMENTS: OWNER_DOCUMENTS_ROUTES.directory,
  AUDIT: OWNER_AUDIT_ROUTES.logs,
  PROFILE: OWNER_PROFILE_ROUTES.details,
  TAX: '/owner/tax',
  SETTINGS: OWNER_SETTINGS_ROUTES.configuration,
  SUBSCRIPTION: '/owner/subscription',
  
  // API Routes (Prefixes)
  API_BASE: '/api/v1/owner',
};
