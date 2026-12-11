import { redirect } from 'next/navigation';
import { MANAGER_INVENTORY_ITEMS_ROUTES } from '@/app/frontend_manager/manager_inventory/inventory_items/config/manager_inventory_items.url_config';
export default async function ManagerInventoryDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_INVENTORY_ITEMS_ROUTES.page + (suffix ? '?' + suffix : ''));
}
