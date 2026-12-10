'use client';

import { useState } from 'react';
import { OWNER_INVENTORY_STOCK_IN_ITEMS } from '../owner_inventory_stock_in_constants/OwnerInventoryStockInConstants';

/** @description Owns local Stock In name/ID search over the original four fixture rows.
 * @dependencies React local state and this leaf's fixture only.
 * @edge-case Empty search retains all rows; unmatched search yields an empty list. No Low Stock view, mutation or persistence.
 */
export function useOwnerInventoryStockIn() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredInventory = OWNER_INVENTORY_STOCK_IN_ITEMS.filter(inv => {
    if (searchTerm && !inv.item.toLowerCase().includes(searchTerm.toLowerCase()) && !inv.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });
  return { searchTerm, setSearchTerm, filteredInventory };
}
