import { redirect } from 'next/navigation';
import { OWNER_INVENTORY_DAMAGE_LOSS_ROUTES } from '@/app/frontend_owner/owner_inventory/inventory_damage_loss/owner_inventory_damage_loss_url_config';
import { ownerInventoryDamageLossRedirect, type OwnerInventoryDamageLossRouteQuery } from '@/app/frontend_owner/owner_inventory/inventory_damage_loss/owner_inventory_damage_loss_utilities/OwnerInventoryDamageLossRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerInventoryDamageLossRouteQuery> }) {
  redirect(ownerInventoryDamageLossRedirect(OWNER_INVENTORY_DAMAGE_LOSS_ROUTES.page, await searchParams));
}
