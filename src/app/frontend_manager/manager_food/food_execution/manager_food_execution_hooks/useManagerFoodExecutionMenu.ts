'use client';
// DATA FLOW: [AI_TODO: Document data flow direction for useManagerFoodExecutionMenu.ts]
// [DATA HOOK] useManagerFoodExecutionMenu
// Responsibility: Fetches the weekly food menu for the selected property.
// Data Flow: ManagerPropertyContext â†’ api.food â†’ local state â†’ ManagerFoodPage
import { useState, useEffect } from 'react';

import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';

import type { FoodMenu } from '@/app/frontend_staff/staff_lib/staff_api/StaffFood';

import type { UseManagerFoodExecutionMenuReturn } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionMenuTypes';
export function useManagerFoodExecutionMenu(): UseManagerFoodExecutionMenuReturn {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState<FoodMenu | null>(null);
  // Reload menu when property changes or context finishes loading.
  useEffect(() => {
    if (!ctxLoading && selectedPropertyId) {
      setLoading(true);
      const data = api.food.getByProperty(selectedPropertyId);
      setMenu(data);
      setLoading(false);
    }
  }, [selectedPropertyId, ctxLoading]);
  return {
    loading,
    menu,
    selectedPropertyId,
    ctxLoading
  };
}