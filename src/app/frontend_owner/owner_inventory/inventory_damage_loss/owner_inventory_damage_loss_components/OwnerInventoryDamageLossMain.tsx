'use client';

import { OwnerInventoryDamageLossHeader } from './OwnerInventoryDamageLossHeader';
import { OwnerInventoryDamageLossFilters } from './OwnerInventoryDamageLossFilters';
import { OwnerInventoryDamageLossTable } from './OwnerInventoryDamageLossTable';
import { useOwnerInventoryDamageLoss } from '../owner_inventory_damage_loss_hooks/useOwnerInventoryDamageLoss';

/** Composes the existing Damage Loss sample screen with leaf-owned search; no sibling dependency. */
export function OwnerInventoryDamageLossMain() {
  const { searchTerm, setSearchTerm, filteredInventory } = useOwnerInventoryDamageLoss();
  return (
    <div className="w-full space-y-6">
      <OwnerInventoryDamageLossHeader />
      <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
        <OwnerInventoryDamageLossFilters searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <OwnerInventoryDamageLossTable filteredInventory={filteredInventory} />
      </div>
    </div>
  );
}
