'use client';

import { OwnerInventoryItemsHeader } from './OwnerInventoryItemsHeader';
import { OwnerInventoryItemsFilters } from './OwnerInventoryItemsFilters';
import { OwnerInventoryItemsTable } from './OwnerInventoryItemsTable';
import { useOwnerInventoryItems } from '../owner_inventory_items_hooks/useOwnerInventoryItems';
import type { OwnerInventoryItemsView } from '../owner_inventory_items_types/OwnerInventoryItemsTypes';

/** Composes the same inventory list for Items and Low Stock; no sibling business imports. */
export function OwnerInventoryItemsMain({ view }: { view: OwnerInventoryItemsView }) {
  const { searchTerm, setSearchTerm, filteredInventory } = useOwnerInventoryItems(view);
  return (
    <div className="w-full space-y-6">
      <OwnerInventoryItemsHeader view={view} />
      <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
        <OwnerInventoryItemsFilters searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <OwnerInventoryItemsTable filteredInventory={filteredInventory} />
      </div>
    </div>
  );
}
