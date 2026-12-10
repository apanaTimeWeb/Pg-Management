'use client';

import { Flame, X, CheckCircle2 } from 'lucide-react';
import { OWNER_FOOD_MENU_SAMPLE_MEAL_TYPES } from '../owner_food_menu_constants/OwnerFoodMenuSampleConstants';
import type { OwnerFoodMenuSampleForm, OwnerFoodMenuSampleMealType } from '../owner_food_menu_types/OwnerFoodMenuSampleTypes';

/** Original sample modal; date/items remain uncontrolled and publish only invokes the existing host callback. */
export function OwnerFoodMenuSampleModal({ menuForm, onClose, onPublish, onTypeChange }: { menuForm: OwnerFoodMenuSampleForm; onClose: () => void; onPublish: () => void; onTypeChange: (type: OwnerFoodMenuSampleMealType) => void }) {
  return (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-border/50 flex items-center justify-between bg-[#1A3A5C] text-white">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#F5A623]" /> Create / Edit Menu
              </h2>
              <button onClick={onClose} className="p-1.5 hover:bg-card/10 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-6 space-y-5">
              {/* Step 1: Date */}
              <div>
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">1. Select Date / Day</label>
                <input type="date" className="w-full px-4 py-2.5 bg-page border border-border rounded-xl focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] text-sm font-bold text-secondary" />
              </div>
              
              {/* Step 2: Meal Type */}
              <div>
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">2. Meal Type</label>
                <div className="flex flex-wrap gap-3">
                  {OWNER_FOOD_MENU_SAMPLE_MEAL_TYPES.map(type => (
                    <label key={type} className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition-colors ${menuForm.type === type ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-card border-border hover:bg-page'}`}>
                      <input type="radio" name="mealType" className="hidden" checked={menuForm.type === type} onChange={() => onTypeChange(type)} />
                      <span className="text-sm font-bold">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Step 3: Items */}
              <div>
                <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">3. Menu Items</label>
                <textarea 
                  rows={3} 
                  placeholder="e.g. Dal Makhani, Paneer Butter Masala, Rice, Roti, Sweet"
                  className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] text-sm resize-none"
                ></textarea>
              </div>
            </div>
            
            <div className="p-5 border-t border-border/50 bg-page flex justify-end gap-3">
              <button onClick={onClose} className="px-6 py-2.5 bg-card border border-border text-secondary rounded-xl font-bold hover:bg-[var(--bg-overlay)] transition-colors">Cancel</button>
              <button onClick={onPublish} className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-green-700 transition-colors shadow-sm">
                <CheckCircle2 className="w-4 h-4" /> Publish Menu
              </button>
            </div>
          </div>
        </div>
  );
}
