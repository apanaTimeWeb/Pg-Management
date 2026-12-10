import { redirect } from 'next/navigation';
import { OWNER_INVENTORY_STOCK_IN_ROUTES } from '@/app/frontend_owner/owner_inventory/inventory_stock_in/owner_inventory_stock_in_url_config';
import { ownerInventoryStockInRedirect, type OwnerInventoryStockInRouteQuery } from '@/app/frontend_owner/owner_inventory/inventory_stock_in/owner_inventory_stock_in_utilities/OwnerInventoryStockInRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerInventoryStockInRouteQuery> }) {
  redirect(ownerInventoryStockInRedirect(OWNER_INVENTORY_STOCK_IN_ROUTES.page, await searchParams));
}
