export const OWNER_INVENTORY_ITEMS_ROUTES = {
  page: '/frontend_owner/owner_inventory/inventory_items',
  lowStock: '/frontend_owner/owner_inventory/inventory_items/low_stock',
  kitchenStock: '/frontend_owner/owner_inventory/inventory_items/kitchen_stock',
  legacyKitchenStock: '/frontend_owner/mess_food/stock',
  legacyItems: '/frontend_owner/inventory/items',
  legacyLowStock: '/frontend_owner/inventory/low_stock',
} as const;

/** Fixture-backed list: no verified or consumed HTTP endpoints. */
export const OWNER_INVENTORY_ITEMS_API = {} as const;
