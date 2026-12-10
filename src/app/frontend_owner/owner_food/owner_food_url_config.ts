import { OWNER_FOOD_MENU_ROUTES } from './food_menu/owner_food_menu_url_config';
import { OWNER_FOOD_MEALS_ROUTES } from './food_meals/owner_food_meals_url_config';
import { OWNER_FOOD_ATTENDANCE_ROUTES } from './food_attendance/owner_food_attendance_url_config';
import { OWNER_FOOD_WASTAGE_ROUTES } from './food_wastage/owner_food_wastage_url_config';
import { OWNER_INVENTORY_ITEMS_ROUTES } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_url_config';

/** Domain route aggregation only; each leaf owns its contracts. */
export const OWNER_FOOD_ROUTES = {
  page: '/frontend_owner/owner_food',
  overview: '/frontend_owner/owner_food/overview',
  legacyOverview: OWNER_FOOD_WASTAGE_ROUTES.mixedHost,
  planner: OWNER_FOOD_MENU_ROUTES.page,
  sampleMenu: OWNER_FOOD_MENU_ROUTES.sample,
  meals: OWNER_FOOD_MEALS_ROUTES.page,
  attendance: OWNER_FOOD_ATTENDANCE_ROUTES.page,
  wastage: OWNER_FOOD_WASTAGE_ROUTES.page,
  kitchenStock: OWNER_INVENTORY_ITEMS_ROUTES.kitchenStock,
} as const;
