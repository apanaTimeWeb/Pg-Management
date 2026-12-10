export interface OwnerInventoryStockInItem {
  id: string;
  item: string;
  category: string;
  stock: number;
  reorderLevel: number;
  status: 'In Stock' | 'Low Stock';
}
