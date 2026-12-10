export type OwnerInventoryItemsView = 'items' | 'lowStock';

export interface OwnerInventoryItem {
  id: string;
  item: string;
  category: string;
  stock: number;
  reorderLevel: number;
  status: 'In Stock' | 'Low Stock';
}
