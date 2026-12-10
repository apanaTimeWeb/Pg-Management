'use client';

import { useState } from 'react';
import type { OwnerFoodMenuSampleForm, OwnerFoodMenuSampleMealType } from '../owner_food_menu_types/OwnerFoodMenuSampleTypes';

/** Sample modal state is mounted at the mixed route host, so closing or switching tabs does not reset meal type. Date/items were uncontrolled and not submitted. */
export function useOwnerFoodMenuSample() {
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [menuForm, setMenuForm] = useState<OwnerFoodMenuSampleForm>({ date: '', type: 'Breakfast', items: '' });
  const openMenu = () => setIsMenuModalOpen(true);
  const closeMenu = () => setIsMenuModalOpen(false);
  const changeMealType = (type: OwnerFoodMenuSampleMealType) => setMenuForm({ ...menuForm, type });
  const publishMenu = () => { alert('Menu Published to Student App!'); setIsMenuModalOpen(false); };
  return { isMenuModalOpen, menuForm, openMenu, closeMenu, changeMealType, publishMenu };
}
