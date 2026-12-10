import type { OwnerInventoryDamageLossItem } from '../owner_inventory_damage_loss_types/OwnerInventoryDamageLossTypes';

/** Existing Damage Loss demonstration inventory; independent fixture, not a transaction ledger. */
export const OWNER_INVENTORY_DAMAGE_LOSS_ITEMS: readonly OwnerInventoryDamageLossItem[] = [
  { id: 'INV-001', item: 'Bedsheets (Single)', category: 'Linen', stock: 150, reorderLevel: 20, status: 'In Stock' },
  { id: 'INV-002', item: 'Pillows', category: 'Linen', stock: 12, reorderLevel: 15, status: 'Low Stock' },
  { id: 'INV-003', item: 'Room Keys', category: 'Hardware', stock: 5, reorderLevel: 10, status: 'Low Stock' },
  { id: 'INV-004', item: 'LED Bulbs 9W', category: 'Electrical', stock: 45, reorderLevel: 20, status: 'In Stock' },
];
