import { redirect } from 'next/navigation';
import { OWNER_INVENTORY_ITEMS_ROUTES } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_url_config';
import { ownerInventoryItemsRedirect, type OwnerInventoryItemsRouteQuery } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_utilities/OwnerInventoryItemsRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerInventoryItemsRouteQuery> }) {
  redirect(ownerInventoryItemsRedirect(OWNER_INVENTORY_ITEMS_ROUTES.kitchenStock, await searchParams));
}
