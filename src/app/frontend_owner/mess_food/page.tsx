import { redirect } from 'next/navigation';
import { OWNER_FOOD_ROUTES } from '@/app/frontend_owner/owner_food/owner_food_url_config';
import { ownerFoodRouteRedirect, type OwnerFoodRouteQuery } from '@/app/frontend_owner/owner_food/owner_food_utilities/OwnerFoodRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerFoodRouteQuery> }) {
  redirect(ownerFoodRouteRedirect(OWNER_FOOD_ROUTES.overview, await searchParams));
}
