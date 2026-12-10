import type { OwnerInventoryStockOutItem } from '../owner_inventory_stock_out_types/OwnerInventoryStockOutTypes';

/** Existing Stock Out demonstration inventory; independent fixture, not a transaction ledger. */
export const OWNER_INVENTORY_STOCK_OUT_ITEMS: readonly OwnerInventoryStockOutItem[] = [
  { id: 'INV-001', item: 'Bedsheets (Single)', category: 'Linen', stock: 150, reorderLevel: 20, status: 'In Stock' },
  { id: 'INV-002', item: 'Pillows', category: 'Linen', stock: 12, reorderLevel: 15, status: 'Low Stock' },
  { id: 'INV-003', item: 'Room Keys', category: 'Hardware', stock: 5, reorderLevel: 10, status: 'Low Stock' },
  { id: 'INV-004', item: 'LED Bulbs 9W', category: 'Electrical', stock: 45, reorderLevel: 20, status: 'In Stock' },
];
