'use client';

import { OwnerInventoryStockOutHeader } from './OwnerInventoryStockOutHeader';
import { OwnerInventoryStockOutFilters } from './OwnerInventoryStockOutFilters';
import { OwnerInventoryStockOutTable } from './OwnerInventoryStockOutTable';
import { useOwnerInventoryStockOut } from '../owner_inventory_stock_out_hooks/useOwnerInventoryStockOut';

/** Composes the existing Stock Out sample screen with leaf-owned search; no sibling dependency. */
export function OwnerInventoryStockOutMain() {
  const { searchTerm, setSearchTerm, filteredInventory } = useOwnerInventoryStockOut();
  return (
    <div className="w-full space-y-6">
      <OwnerInventoryStockOutHeader />
      <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
        <OwnerInventoryStockOutFilters searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <OwnerInventoryStockOutTable filteredInventory={filteredInventory} />
      </div>
    </div>
  );
}
