import { redirect } from 'next/navigation';
import { MANAGER_ROOMS_MANAGEMENT_ROUTES } from '@/app/frontend_manager/manager_rooms/rooms_management/config/manager_rooms_management.url_config';
export default async function ManagerRoomsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  redirect(MANAGER_ROOMS_MANAGEMENT_ROUTES.page + (query.size ? '?' + query.toString() : ''));
}
