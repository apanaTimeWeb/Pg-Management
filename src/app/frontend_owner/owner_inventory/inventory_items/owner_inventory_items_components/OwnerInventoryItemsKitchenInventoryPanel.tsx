import { Package, Plus } from 'lucide-react';

/** Original kitchen inventory sample panel, mounted by the legacy Mess/Food route host. No shared stock state or Add Stock handler existed. */
export function OwnerInventoryItemsKitchenInventoryPanel() {
  return (
          <div className="p-5 animate-in fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-primary flex items-center gap-2"><Package className="w-5 h-5 text-blue-500"/> Kitchen Stock & Inventory</h3>
              <button className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors">
                <Plus className="w-4 h-4" /> Add Stock
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-page border-y border-border/50 text-[var(--text-disabled)] text-xs uppercase tracking-wider font-bold">
                    <th className="p-4">Item Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Current Stock</th>
                    <th className="p-4">Reorder Level</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <tr className="hover:bg-page/50 transition-colors">
                    <td className="p-4 font-bold text-primary">Aashirvaad Atta (Wheat)</td>
                    <td className="p-4 text-sm text-secondary">Grains</td>
                    <td className="p-4 text-sm font-bold">25 Kg</td>
                    <td className="p-4 text-sm text-secondary">10 Kg</td>
                    <td className="p-4"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-lg uppercase">In Stock</span></td>
                  </tr>
                  <tr className="hover:bg-page/50 transition-colors">
                    <td className="p-4 font-bold text-primary">Toor Dal</td>
                    <td className="p-4 text-sm text-secondary">Pulses</td>
                    <td className="p-4 text-sm font-bold text-red-600">2 Kg</td>
                    <td className="p-4 text-sm text-secondary">5 Kg</td>
                    <td className="p-4"><span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg uppercase">Low Stock</span></td>
                  </tr>
                  <tr className="hover:bg-page/50 transition-colors">
                    <td className="p-4 font-bold text-primary">Amul Butter</td>
                    <td className="p-4 text-sm text-secondary">Dairy</td>
                    <td className="p-4 text-sm font-bold">1.5 Kg</td>
                    <td className="p-4 text-sm text-secondary">2 Kg</td>
                    <td className="p-4"><span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg uppercase">Low Stock</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
  );
}
