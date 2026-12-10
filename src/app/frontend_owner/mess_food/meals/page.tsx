import { redirect } from 'next/navigation';
import { OWNER_FOOD_MEALS_ROUTES } from '@/app/frontend_owner/owner_food/food_meals/owner_food_meals_url_config';
import { ownerFoodMealsRedirect, type OwnerFoodMealsRouteQuery } from '@/app/frontend_owner/owner_food/food_meals/owner_food_meals_utilities/OwnerFoodMealsRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerFoodMealsRouteQuery> }) {
  redirect(ownerFoodMealsRedirect(OWNER_FOOD_MEALS_ROUTES.page, await searchParams));
}
