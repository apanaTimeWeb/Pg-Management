/** Planned URLs only (B04; IDs 135,136,145,147,148,202,205,206). No route is activated. */
const root = '/frontend_admin/admin_accommodation/accommodation_properties';
export const ADMIN_ACCOMMODATION_PROPERTIES_ROUTES = {
  list: root, create: `${root}/create`, detailPattern: `${root}/[id]`, information: `${root}?view=information`,
  rooms: '/frontend_admin/admin_accommodation/accommodation_rooms',
  team: '/frontend_admin/admin_staff/staff_directory',
  subscription: '/frontend_admin/admin_finance/finance_subscription',
  dashboard: '/frontend_admin/admin_dashboard/dashboard_overview',
} as const;
export const ADMIN_ACCOMMODATION_PROPERTIES_API = {
  status: 'CONTRACT_MISSING', list: null, detail: null, quota: null, create: null, updateInformation: null,
  suspend: null, archive: null, delete: null, pricingList: null, pricingCreate: null, pricingDelete: null,
  uploadLogo: null, uploadPhotos: null, replaceAgreement: null,
} as const;
