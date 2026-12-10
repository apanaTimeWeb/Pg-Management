import { AlertTriangle, Plus } from 'lucide-react';

/** Original log heading and presentational Log Wastage control; no action handler existed. */
export function OwnerFoodWastageHeader() {
  return (
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-primary flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-500"/> Daily Food Wastage Log</h3>
              <button className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors">
                <Plus className="w-4 h-4" /> Log Wastage
              </button>
            </div>
  );
}
