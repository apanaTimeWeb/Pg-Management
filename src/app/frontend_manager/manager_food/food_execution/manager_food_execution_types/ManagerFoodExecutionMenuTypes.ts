import type { FoodMenu } from '@/app/frontend_staff/staff_lib/staff_api/StaffFood';
export interface ManagerFoodExecutionMenuData {
  loading: boolean;
  menu: FoodMenu | null;
  selectedPropertyId: string | null;
  ctxLoading: boolean;
}
export interface UseManagerFoodExecutionMenuReturn extends ManagerFoodExecutionMenuData {}