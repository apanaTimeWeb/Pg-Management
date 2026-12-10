'use client';

import { useState } from 'react';
import { OWNER_INVENTORY_ITEMS } from '../owner_inventory_items_constants/OwnerInventoryItemsConstants';
import type { OwnerInventoryItemsView } from '../owner_inventory_items_types/OwnerInventoryItemsTypes';

/** Owns local search and the existing status-based low-stock selection.
 * Search matches item name or ID case-insensitively; no network or mutation.
 */
export function useOwnerInventoryItems(view: OwnerInventoryItemsView) {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredInventory = OWNER_INVENTORY_ITEMS.filter(inv => {
    if (view === 'lowStock' && inv.status !== 'Low Stock') return false;
    if (searchTerm && !inv.item.toLowerCase().includes(searchTerm.toLowerCase()) && !inv.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });
  return { searchTerm, setSearchTerm, filteredInventory };
}
