import { OWNER_AUDIT_ROUTES } from '@/app/frontend_owner/owner_audit/owner_audit_url_config';
import { OWNER_REPORTS_ROUTES } from '@/app/frontend_owner/owner_reports/owner_reports_url_config';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OWNER_SETTINGS_ROUTES } from '@/app/frontend_owner/owner_settings/owner_settings_url_config';
import { OWNER_NOTIFICATIONS_ROUTES } from '@/app/frontend_owner/owner_notifications/owner_notifications_url_config';
import { OWNER_INVENTORY_ROUTES } from '@/app/frontend_owner/owner_inventory/owner_inventory_url_config';
import { OWNER_MAINTENANCE_ROUTES } from '@/app/frontend_owner/owner_maintenance/owner_maintenance_url_config';
import { OWNER_MAINTENANCE_PREVENTIVE_ROUTES } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_url_config';
import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';
import { OWNER_FOOD_ROUTES } from '@/app/frontend_owner/owner_food/owner_food_url_config';
import { OWNER_NOTICES_ROUTES } from '@/app/frontend_owner/owner_notices/owner_notices_url_config';
import { OWNER_DOCUMENTS_ROUTES } from '@/app/frontend_owner/owner_documents/owner_documents_url_config';
import type { OwnerNavigationItemConfig, OwnerNavigationSubItem, OwnerNavigationItemProps } from '../owner_navigation_types/OwnerNavigationTypes';

/** Preserve original pathname and domain matching, including group query stripping. */
export function resolveOwnerNavigationActiveState(item: OwnerNavigationItemConfig, pathname: string) {
  const hasActiveChild = item.subItems?.some((sub: OwnerNavigationSubItem) => { const path = sub.href.split('?')[0]; return pathname === path || pathname.startsWith(path + '/') || (item.key === 'complaints_maintenance' && sub.href === OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample && (pathname === OWNER_MAINTENANCE_ROUTES.page || pathname.startsWith(OWNER_MAINTENANCE_ROUTES.page + '/'))); });
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/') || hasActiveChild || (item.key === 'pg_settings' && (pathname === OWNER_SETTINGS_ROUTES.page || pathname.startsWith(OWNER_SETTINGS_ROUTES.page + '/'))) || (item.key === 'notifications' && (pathname === OWNER_NOTIFICATIONS_ROUTES.page || pathname.startsWith(OWNER_NOTIFICATIONS_ROUTES.page + '/'))) || (item.key === 'my_profile' && (pathname === OWNER_PROFILE_ROUTES.page || pathname.startsWith(OWNER_PROFILE_ROUTES.page + '/'))) || (item.key === 'activity_audit' && (pathname === OWNER_AUDIT_ROUTES.page || pathname.startsWith(OWNER_AUDIT_ROUTES.page + '/'))) || (item.key === 'reports_analytics' && (pathname === OWNER_REPORTS_ROUTES.page || pathname.startsWith(OWNER_REPORTS_ROUTES.page + '/'))) || (item.key === 'documents' && (pathname === OWNER_DOCUMENTS_ROUTES.page || pathname.startsWith(OWNER_DOCUMENTS_ROUTES.page + '/'))) || (item.key === 'notices' && (pathname === OWNER_NOTICES_ROUTES.page || pathname.startsWith(OWNER_NOTICES_ROUTES.page + '/'))) || (item.key === 'mess_food' && (pathname === OWNER_FOOD_ROUTES.page || pathname.startsWith(OWNER_FOOD_ROUTES.page + '/')));
  return { hasActiveChild, isActive };
}

/** Preserve special Inventory/Maintenance/Complaint child matching; other children remain pathname-only. */
export function isOwnerNavigationSubItemActive(item: OwnerNavigationItemConfig, sub: OwnerNavigationSubItem, pathname: string, complaintView: OwnerNavigationItemProps['complaintView']) {
  const isComplaintView = item.key === 'complaints_maintenance' && sub.href.startsWith(OWNER_COMPLAINTS_TICKETS_ROUTES.page + '?');
  const isMaintenanceView = item.key === 'complaints_maintenance' && sub.href === OWNER_MAINTENANCE_PREVENTIVE_ROUTES.sample;
  const isInventoryItemsView = item.key === 'inventory' && sub.href === OWNER_INVENTORY_ROUTES.items;
  const isSubActive = isInventoryItemsView
  ? pathname === OWNER_INVENTORY_ROUTES.items || pathname === OWNER_INVENTORY_ROUTES.kitchenStock
  : isMaintenanceView
  ? pathname === OWNER_MAINTENANCE_ROUTES.page || pathname.startsWith(OWNER_MAINTENANCE_ROUTES.page + '/')
  : isComplaintView
  ? pathname === OWNER_COMPLAINTS_TICKETS_ROUTES.page && complaintView !== undefined && sub.href === OWNER_COMPLAINTS_TICKETS_ROUTES[complaintView]
  : pathname === sub.href || pathname.startsWith(sub.href + '/');
  return isSubActive;
}
