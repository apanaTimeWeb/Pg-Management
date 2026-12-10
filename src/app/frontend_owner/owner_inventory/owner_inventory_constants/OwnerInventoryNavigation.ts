import { OWNER_INVENTORY_ROUTES } from '../owner_inventory_url_config';

/** Routing presentation only; original sidebar order and labels retained. */
export const OWNER_INVENTORY_SIDEBAR_LINKS = [
  { label: 'Items', href: OWNER_INVENTORY_ROUTES.items },
  { label: 'Stock In', href: OWNER_INVENTORY_ROUTES.stockIn },
  { label: 'Stock Out', href: OWNER_INVENTORY_ROUTES.stockOut },
  { label: 'Low Stock', href: OWNER_INVENTORY_ROUTES.lowStock },
  { label: 'Damage / Loss', href: OWNER_INVENTORY_ROUTES.damageLoss },
] as const;

/** Domain layout also exposes the existing standalone Kitchen Stock view. */
export const OWNER_INVENTORY_DOMAIN_LINKS = [
  ...OWNER_INVENTORY_SIDEBAR_LINKS,
  { label: 'Kitchen Stock', href: OWNER_INVENTORY_ROUTES.kitchenStock },
] as const;
