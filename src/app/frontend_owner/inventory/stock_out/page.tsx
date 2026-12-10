import { redirect } from 'next/navigation';
import { OWNER_INVENTORY_STOCK_OUT_ROUTES } from '@/app/frontend_owner/owner_inventory/inventory_stock_out/owner_inventory_stock_out_url_config';
import { ownerInventoryStockOutRedirect, type OwnerInventoryStockOutRouteQuery } from '@/app/frontend_owner/owner_inventory/inventory_stock_out/owner_inventory_stock_out_utilities/OwnerInventoryStockOutRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerInventoryStockOutRouteQuery> }) {
  redirect(ownerInventoryStockOutRedirect(OWNER_INVENTORY_STOCK_OUT_ROUTES.page, await searchParams));
}
