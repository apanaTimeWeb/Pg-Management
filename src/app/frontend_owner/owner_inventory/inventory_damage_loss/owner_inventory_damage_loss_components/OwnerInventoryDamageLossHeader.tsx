import { Package, Plus } from 'lucide-react';

/** Original Damage Loss heading and presentational Add Item control; no submit handler existed. */
export function OwnerInventoryDamageLossHeader() {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2"><Package className="w-6 h-6 text-purple-500"/> Inventory: Damage Loss</h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Manage asset and consumables stock levels.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>
  );
}
