'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';

interface Props {  }
export default function ManagerFoodExecutionHeader({}: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Utensils className="w-6 h-6"/>
            </div>
            Mess & Food Operations
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage daily meal counts, menu schedules, and food complaints.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all">
            <ChefHat className="w-4 h-4" /> Message Cook
          </button>
        </div>
      </div>
  );
}
