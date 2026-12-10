'use client';

import { OwnerInventoryStockInHeader } from './OwnerInventoryStockInHeader';
import { OwnerInventoryStockInFilters } from './OwnerInventoryStockInFilters';
import { OwnerInventoryStockInTable } from './OwnerInventoryStockInTable';
import { useOwnerInventoryStockIn } from '../owner_inventory_stock_in_hooks/useOwnerInventoryStockIn';

/** Composes the existing Stock In sample screen with leaf-owned search; no sibling dependency. */
export function OwnerInventoryStockInMain() {
  const { searchTerm, setSearchTerm, filteredInventory } = useOwnerInventoryStockIn();
  return (
    <div className="w-full space-y-6">
      <OwnerInventoryStockInHeader />
      <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
        <OwnerInventoryStockInFilters searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <OwnerInventoryStockInTable filteredInventory={filteredInventory} />
      </div>
    </div>
  );
}
