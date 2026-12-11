'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';
import { TODAY_MENU } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_mocks/manager_food_execution_fixtures/manager_food_execution.fixtures';
interface Props { activeMeal: MealType; setActiveMeal: (meal: MealType) => void; getMealIcon: (meal: MealType) => React.ReactNode; }
export default function ManagerFoodExecutionDailyCounts({ activeMeal, setActiveMeal, getMealIcon }: Props) {
  return (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              <div className="flex flex-col md:flex-row gap-6">
                {/* Left: Select Meal */}
                <div className="w-full md:w-64 space-y-2 shrink-0">
                  <h3 className="font-bold text-primary mb-3">Select Meal</h3>
                  {['Breakfast', 'Lunch', 'Snacks', 'Dinner'].map((meal) => (
                    <button
                      key={meal}
                      onClick={() => setActiveMeal(meal as MealType)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        activeMeal === meal 
                          ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300' 
                          : 'border-border/60 bg-card text-secondary hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 font-bold">
                        {getMealIcon(meal as MealType)} {meal}
                      </div>
                      {activeMeal === meal && <CheckCircle2 className="w-5 h-5" />}
                    </button>
                  ))}
                </div>

                {/* Right: Meal Stats & Actions */}
                <div className="flex-1 space-y-6">
                  
                  <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h2 className="text-xl font-black text-primary flex items-center gap-2">
                          {getMealIcon(activeMeal)} {activeMeal} Count
                        </h2>
                        <p className="text-sm text-secondary font-medium mt-1">Menu: <b>{TODAY_MENU[activeMeal]}</b></p>
                      </div>
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all">
                        Mark Attendance (Scanner)
                      </button>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-page/50 border border-border p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-secondary uppercase tracking-wider">Total Expecting</p>
                        <h3 className="text-2xl font-black text-primary mt-1">125</h3>
                      </div>
                      <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-red-600 uppercase tracking-wider">Opted-Out</p>
                        <h3 className="text-2xl font-black text-red-700 mt-1">15</h3>
                        <p className="text-[10px] text-red-600/80 mt-1">Will not eat</p>
                      </div>
                      <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">Extra/Special</p>
                        <h3 className="text-2xl font-black text-orange-700 mt-1">5</h3>
                        <p className="text-[10px] text-orange-600/80 mt-1">Guests / Sick</p>
                      </div>
                      <div className="bg-green-50 border border-green-100 p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-green-600 uppercase tracking-wider">Actual Kitchen Target</p>
                        <h3 className="text-2xl font-black text-green-700 mt-1">115</h3>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-start gap-3">
                    <ChefHat className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-blue-900 text-sm">Cook Execution</h4>
                      <p className="text-xs text-blue-800 mt-1">The kitchen staff uses the <b>Actual Kitchen Target</b> (115 plates) to prepare the food. As a manager, you track the attendance at the counter.</p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
  );
}
