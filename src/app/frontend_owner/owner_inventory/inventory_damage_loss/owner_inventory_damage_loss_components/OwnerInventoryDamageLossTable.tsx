import { Eye, Edit3 } from 'lucide-react';
import type { OwnerInventoryDamageLossItem } from '../owner_inventory_damage_loss_types/OwnerInventoryDamageLossTypes';

/** Renders the original item list, statuses, empty state and presentational action controls. */
export function OwnerInventoryDamageLossTable({ filteredInventory }: { filteredInventory: readonly OwnerInventoryDamageLossItem[] }) {
  return (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/50 bg-page/30 text-[10px] uppercase tracking-wider text-secondary">
                <th className="p-4 font-bold">Item Details</th>
                <th className="p-4 font-bold">Category</th>
                <th className="p-4 font-bold">Current Stock</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredInventory.map((inv) => (
                <tr key={inv.id} className="hover:bg-page/30 transition-colors group">
                  <td className="p-4">
                    <p className="text-sm font-bold text-primary">{inv.item}</p>
                    <p className="text-[10px] text-[var(--text-disabled)] mt-0.5 font-mono">{inv.id}</p>
                  </td>
                  <td className="p-4 text-sm font-medium text-secondary">{inv.category}</td>
                  <td className="p-4">
                    <p className="text-lg font-black text-primary">{inv.stock} <span className="text-xs text-secondary font-medium">units</span></p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 border rounded-md text-[10px] font-bold uppercase tracking-wide ${inv.status === 'In Stock' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200"><Edit3 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredInventory.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-secondary font-medium">No items found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
  );
}
