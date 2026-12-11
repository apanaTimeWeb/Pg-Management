'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';
import { TODAY_MENU } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_mocks/manager_food_execution_fixtures/manager_food_execution.fixtures';
interface Props { getMealIcon: (meal: MealType) => React.ReactNode; }
export default function ManagerFoodExecutionMenu({ getMealIcon }: Props) {
  return (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-sm">Today&apos;s Menu</button>
                  <button className="px-4 py-2 bg-card border border-border text-secondary hover:text-primary rounded-lg text-sm font-bold shadow-sm">Weekly View</button>
                  <button className="px-4 py-2 bg-card border border-border text-secondary hover:text-primary rounded-lg text-sm font-bold shadow-sm">Menu History</button>
                </div>
                
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-card border border-border text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Special Meal
                  </button>
                  <button className="px-4 py-2 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/50 hover:bg-red-100 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2">
                    <XCircle className="w-4 h-4" /> Cancel a Meal
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {Object.entries(TODAY_MENU).map(([meal, menu]) => (
                  <div key={meal} className="bg-card p-5 rounded-2xl border border-border shadow-sm flex flex-col h-full relative group">
                    <div className="flex items-center gap-2 mb-4 text-indigo-600">
                      {getMealIcon(meal as MealType)}
                      <h3 className="font-black">{meal}</h3>
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-sm font-bold text-primary leading-relaxed">{menu}</p>
                    </div>
                    
                    <button className="mt-6 w-full py-2 bg-page text-secondary border border-border hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2">
                      <Edit3 className="w-3.5 h-3.5" /> Edit/Change Menu
                    </button>
                    
                    {/* Tooltip on Edit */}
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 p-2 bg-gray-800 text-white text-[10px] font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none text-center">
                      Requires Owner approval if configured.
                    </div>
                  </div>
                ))}
              </div>

            </div>
  );
}
