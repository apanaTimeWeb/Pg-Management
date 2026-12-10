export interface OwnerInventoryStockOutItem {
  id: string;
  item: string;
  category: string;
  stock: number;
  reorderLevel: number;
  status: 'In Stock' | 'Low Stock';
}
