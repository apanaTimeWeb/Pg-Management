// @ts-nocheck
// RESPONSIBILITY: Centralized URL configuration for the Owner module.

import { OWNER_FOOD_MENU_ROUTES } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_url_config';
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
  FOOD: OWNER_FOOD_MENU_ROUTES.page,
  REPORTS: '/owner/reports',
  COMPLAINTS: '/owner/complaints',
  NOTICES: '/owner/notices',
  TAX: '/owner/tax',
  SETTINGS: '/owner/settings',
  SUBSCRIPTION: '/owner/subscription',
  
  // API Routes (Prefixes)
  API_BASE: '/api/v1/owner',
};
