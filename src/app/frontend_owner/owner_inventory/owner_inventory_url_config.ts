import { OWNER_INVENTORY_ITEMS_ROUTES } from './inventory_items/owner_inventory_items_url_config';
import { OWNER_INVENTORY_STOCK_IN_ROUTES } from './inventory_stock_in/owner_inventory_stock_in_url_config';
import { OWNER_INVENTORY_STOCK_OUT_ROUTES } from './inventory_stock_out/owner_inventory_stock_out_url_config';
import { OWNER_INVENTORY_DAMAGE_LOSS_ROUTES } from './inventory_damage_loss/owner_inventory_damage_loss_url_config';

/** Domain routing only. Each leaf owns its route and API contract. */
export const OWNER_INVENTORY_ROUTES = {
  page: '/frontend_owner/owner_inventory',
  items: OWNER_INVENTORY_ITEMS_ROUTES.page,
  stockIn: OWNER_INVENTORY_STOCK_IN_ROUTES.page,
  stockOut: OWNER_INVENTORY_STOCK_OUT_ROUTES.page,
  lowStock: OWNER_INVENTORY_ITEMS_ROUTES.lowStock,
  damageLoss: OWNER_INVENTORY_DAMAGE_LOSS_ROUTES.page,
  kitchenStock: OWNER_INVENTORY_ITEMS_ROUTES.kitchenStock,
} as const;
