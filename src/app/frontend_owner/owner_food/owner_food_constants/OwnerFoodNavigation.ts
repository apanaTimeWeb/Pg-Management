import { OWNER_FOOD_ROUTES } from '../owner_food_url_config';

export const OWNER_FOOD_DOMAIN_LINKS = [
  { label: 'Mess / Food Overview', href: OWNER_FOOD_ROUTES.overview },
  { label: 'Food Menu Planner', href: OWNER_FOOD_ROUTES.planner },
  { label: 'Food Menu Sample', href: OWNER_FOOD_ROUTES.sampleMenu },
  { label: 'Meals Tracking', href: OWNER_FOOD_ROUTES.meals },
  { label: 'Meal Attendance', href: OWNER_FOOD_ROUTES.attendance },
  { label: 'Food Wastage', href: OWNER_FOOD_ROUTES.wastage },
  { label: 'Kitchen Stock', href: OWNER_FOOD_ROUTES.kitchenStock },
] as const;
