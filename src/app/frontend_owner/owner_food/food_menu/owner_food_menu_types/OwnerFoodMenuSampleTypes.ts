import type { OWNER_FOOD_MENU_SAMPLE_MEAL_TYPES } from '../owner_food_menu_constants/OwnerFoodMenuSampleConstants';

export type OwnerFoodMenuSampleMealType = typeof OWNER_FOOD_MENU_SAMPLE_MEAL_TYPES[number];
export interface OwnerFoodMenuSampleForm {
  date: string;
  type: OwnerFoodMenuSampleMealType;
  items: string;
}
