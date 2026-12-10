'use client';

import { useState, useEffect } from 'react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { ownerFoodMenuApi } from '../owner_food_menu_api/OwnerFoodMenuApi';
import { OWNER_FOOD_MENU_DEFAULT, createOwnerFoodMenuDummy } from '../owner_food_menu_constants/OwnerFoodMenuConstants';
import type { OwnerFoodMenu, OwnerFoodMenuDay, OwnerFoodMenuWeekday, OwnerFoodMenuMeal } from '../owner_food_menu_types/OwnerFoodMenuTypes';

/** @description Owns the original property-based stored planner state and handlers.
 * @dependencies Owner session/property context and leaf-local browser-storage service.
 * @edge-case All selects the first property, fallback service record remains truthy, save retains 1500ms read-view transition and error logging.
 */
export function useOwnerFoodMenu() {
  const user = typeof window !== 'undefined' ? getSession() : null;
  const { properties, selectedPropertyId, setSelectedPropertyId } = useOwnerPropertyContext();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [menu, setMenu] = useState<Partial<OwnerFoodMenu>>(OWNER_FOOD_MENU_DEFAULT);
  const [isEditing, setIsEditing] = useState(false);
  const [hasMenu, setHasMenu] = useState(false);

  useEffect(() => {
    if (!user) return;
    
    if (selectedPropertyId === 'all' && properties.length > 0) {
      if (setSelectedPropertyId) setSelectedPropertyId(properties[0].id);
      return;
    }

    if (selectedPropertyId && selectedPropertyId !== 'all') {
      setLoading(true);
      const data = ownerFoodMenuApi.getByProperty(selectedPropertyId);
      if (data) {
        setMenu(data);
        setHasMenu(true);
        setIsEditing(false);
      } else {
        setMenu(OWNER_FOOD_MENU_DEFAULT);
        setHasMenu(false);
        setIsEditing(false); // Show empty state first
      }
      setLoading(false);
      setSuccessMsg('');
    }
  }, [selectedPropertyId, properties.length, user?.id, setSelectedPropertyId]);

  const handleFillDummyData = () => setMenu(createOwnerFoodMenuDummy());

  const handleSave = () => {
    if (!selectedPropertyId || selectedPropertyId === 'all') return;
    setSaving(true);
    try {
      ownerFoodMenuApi.save(selectedPropertyId, menu);
      setSuccessMsg('Food Menu saved successfully!');
      setHasMenu(true);
      setTimeout(() => {
        setSuccessMsg('');
        setIsEditing(false); // Switch to read-only view after save
      }, 1500);
    } catch (err: any) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const parseDay = (val: string = ''): OwnerFoodMenuDay => {
    try {
      return JSON.parse(val);
    } catch (e: any) {
      return { breakfast: '', lunch: '', dinner: val };
    }
  };

  const handleMealChange = (day: OwnerFoodMenuWeekday, meal: OwnerFoodMenuMeal, value: string) => {
    const current = parseDay(menu[day]);
    current[meal] = value;
    setMenu(prev => ({ ...prev, [day]: JSON.stringify(current) }));
  };

  const handleMonthEndChange = (val: string) => setMenu(prev => ({ ...prev, monthEndSpecial: val }));
  return { properties, selectedPropertyId, setSelectedPropertyId, loading, saving, successMsg, menu, isEditing, setIsEditing, hasMenu, parseDay, handleFillDummyData, handleSave, handleMealChange, handleMonthEndChange };
}
