import { Flame } from 'lucide-react';

/** Original static Meals Planned overview card; not a prepared-meal count. */
export function OwnerFoodMenuPlannedKpi() {
  return (
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl"><Flame className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Meals Planned</p>
            <h3 className="text-2xl font-black text-primary">4</h3>
          </div>
        </div>
  );
}
