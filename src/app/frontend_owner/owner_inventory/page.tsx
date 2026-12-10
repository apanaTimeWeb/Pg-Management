import { redirect } from 'next/navigation';
import { OWNER_INVENTORY_ROUTES } from './owner_inventory_url_config';
import { ownerInventoryRouteRedirect, type OwnerInventoryRouteQuery } from './owner_inventory_utilities/OwnerInventoryRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerInventoryRouteQuery> }) {
  redirect(ownerInventoryRouteRedirect(OWNER_INVENTORY_ROUTES.items, await searchParams));
}
