import { redirect } from 'next/navigation';
import { MANAGER_FOOD_EXECUTION_ROUTES } from '@/app/frontend_manager/manager_food/food_execution/config/manager_food_execution.url_config';
export default async function ManagerFoodDomainPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach(item => query.append(key, item));
    else if (value !== undefined) query.set(key, value);
  }
  const suffix = query.toString();
  redirect(MANAGER_FOOD_EXECUTION_ROUTES.page + (suffix ? '?' + suffix : ''));
}
