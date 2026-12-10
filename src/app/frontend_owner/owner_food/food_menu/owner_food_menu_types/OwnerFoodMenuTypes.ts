import type { BaseEntity } from '@/lib/types/contract';
import type { OWNER_FOOD_MENU_WEEKDAYS } from '../owner_food_menu_constants/OwnerFoodMenuConstants';

export interface OwnerFoodMenu extends BaseEntity {
  propertyId: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
  monthEndSpecial: string;
}

export type OwnerFoodMenuWeekday = typeof OWNER_FOOD_MENU_WEEKDAYS[number];
export type OwnerFoodMenuMeal = 'breakfast' | 'lunch' | 'dinner';
export type OwnerFoodMenuDay = Record<OwnerFoodMenuMeal, string>;
