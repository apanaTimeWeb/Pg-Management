'use client';

import { useState } from 'react';
import { OWNER_INVENTORY_STOCK_OUT_ITEMS } from '../owner_inventory_stock_out_constants/OwnerInventoryStockOutConstants';

/** @description Owns local Stock Out name/ID search over the original four fixture rows.
 * @dependencies React local state and this leaf's fixture only.
 * @edge-case Empty search retains all rows; unmatched search yields an empty list. No Low Stock view, mutation or persistence.
 */
export function useOwnerInventoryStockOut() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredInventory = OWNER_INVENTORY_STOCK_OUT_ITEMS.filter(inv => {
    if (searchTerm && !inv.item.toLowerCase().includes(searchTerm.toLowerCase()) && !inv.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });
  return { searchTerm, setSearchTerm, filteredInventory };
}
