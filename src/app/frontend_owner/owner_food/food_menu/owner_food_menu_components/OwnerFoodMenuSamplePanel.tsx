import { Edit3, Coffee, UtensilsCrossed } from 'lucide-react';
import { OWNER_FOOD_MENU_SAMPLE_DAYS } from '../owner_food_menu_constants/OwnerFoodMenuSampleConstants';

/** Original two-day menu card panel. Daily/Weekly/Monthly and card Edit controls remain presentational. */
export function OwnerFoodMenuSamplePanel() {
  return (
          <div className="p-5 animate-in fade-in">
            <div className="flex gap-2 mb-6 border-b border-border/50 pb-4 overflow-x-auto">
              <button className="px-5 py-2 rounded-xl bg-orange-50 text-orange-700 font-bold text-sm shrink-0 border border-orange-200">Daily Menu</button>
              <button className="px-5 py-2 rounded-xl bg-card hover:bg-page text-secondary font-bold text-sm shrink-0 border border-border">Weekly Menu</button>
              <button className="px-5 py-2 rounded-xl bg-card hover:bg-page text-secondary font-bold text-sm shrink-0 border border-border">Monthly Menu</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {OWNER_FOOD_MENU_SAMPLE_DAYS.map((dayPlan) => (
                <div key={dayPlan.day} className="border border-border rounded-2xl overflow-hidden shadow-sm">
                  <div className="bg-[#1A3A5C] text-white p-4 flex justify-between items-center">
                    <h3 className="font-bold">{dayPlan.day}</h3>
                    <button className="p-1 hover:bg-card/20 rounded-md transition-colors"><Edit3 className="w-4 h-4" /></button>
                  </div>
                  <div className="p-0 divide-y divide-gray-100">
                    <div className="p-4 flex gap-4 hover:bg-page transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0"><Coffee className="w-5 h-5" /></div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Breakfast</h4>
                        <p className="text-sm font-semibold text-primary">{dayPlan.meals.breakfast}</p>
                      </div>
                    </div>
                    <div className="p-4 flex gap-4 hover:bg-page transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0"><UtensilsCrossed className="w-5 h-5" /></div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Lunch</h4>
                        <p className="text-sm font-semibold text-primary">{dayPlan.meals.lunch}</p>
                      </div>
                    </div>
                    <div className="p-4 flex gap-4 hover:bg-page transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><Coffee className="w-5 h-5" /></div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Snacks</h4>
                        <p className="text-sm font-semibold text-primary">{dayPlan.meals.snacks}</p>
                      </div>
                    </div>
                    <div className="p-4 flex gap-4 hover:bg-page transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0"><UtensilsCrossed className="w-5 h-5" /></div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Dinner</h4>
                        <p className="text-sm font-semibold text-primary">{dayPlan.meals.dinner}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
  );
}
