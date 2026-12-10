export const OWNER_FOOD_MENU_ROUTES = {
  page: '/frontend_owner/owner_food/food_menu',
  legacyRolePlanner: '/owner/food',
  legacyPlanner: '/frontend_owner/owner_food',
  sample: '/frontend_owner/owner_food/food_menu/sample',
  legacySample: '/frontend_owner/mess_food/menu',
} as const;

/** Sample and existing stored planner have no consumed HTTP contract. */
export const OWNER_FOOD_MENU_API = {} as const;
