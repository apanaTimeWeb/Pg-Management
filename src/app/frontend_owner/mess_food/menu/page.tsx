import { redirect } from 'next/navigation';
import { OWNER_FOOD_MENU_ROUTES } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_url_config';
import { ownerFoodMenuRedirect, type OwnerFoodMenuRouteQuery } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_utilities/OwnerFoodMenuRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerFoodMenuRouteQuery> }) {
  redirect(ownerFoodMenuRedirect(OWNER_FOOD_MENU_ROUTES.sample, await searchParams));
}
