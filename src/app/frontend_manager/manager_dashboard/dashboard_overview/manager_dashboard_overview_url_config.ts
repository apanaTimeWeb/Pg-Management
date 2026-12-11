/** Canonical overview route; legacy aliases are registered in next.config.ts. */
export const MANAGER_DASHBOARD_URL = '/frontend_manager/manager_dashboard/dashboard_overview' as const;

// Existing shortcut destinations, including legacy paths and query parameters.
export const MANAGER_DASHBOARD_OVERVIEW_QUICK_LINKS = {
  admissions: '/frontend_manager/manager_admissions',
  checkIn: '/frontend_manager/manager_check_in',
  checkOut: '/frontend_manager/manager_check_in?mode=checkout',
  rooms: '/frontend_manager/manager_rooms',
  attendance: '/frontend_manager/manager_attendance',
  finance: '/frontend_manager/manager_finance',
  leaves: '/frontend_manager/manager_leaves',
  visitors: '/frontend_manager/manager_visitors',
  complaints: '/frontend_manager/manager_complaints',
  maintenance: '/frontend_manager/manager_maintenance',
  broadcasts: '/frontend_manager/manager_broadcasts',
  students: '/frontend_manager/manager_students',
  notifications: '/frontend_manager/manager_notifications',
} as const;
