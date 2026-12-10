import type { OwnerInventoryItem } from '../owner_inventory_items_types/OwnerInventoryItemsTypes';

/** Existing demonstration inventory; no persistence or HTTP contract. */
export const OWNER_INVENTORY_ITEMS: readonly OwnerInventoryItem[] = [
  { id: 'INV-001', item: 'Bedsheets (Single)', category: 'Linen', stock: 150, reorderLevel: 20, status: 'In Stock' },
  { id: 'INV-002', item: 'Pillows', category: 'Linen', stock: 12, reorderLevel: 15, status: 'Low Stock' },
  { id: 'INV-003', item: 'Room Keys', category: 'Hardware', stock: 5, reorderLevel: 10, status: 'Low Stock' },
  { id: 'INV-004', item: 'LED Bulbs 9W', category: 'Electrical', stock: 45, reorderLevel: 20, status: 'In Stock' },
];
