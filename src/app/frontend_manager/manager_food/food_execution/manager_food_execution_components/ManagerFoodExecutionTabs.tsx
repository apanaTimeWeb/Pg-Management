'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';

interface Props { activeTab: TabType; setActiveTab: (tab: TabType) => void; }
export default function ManagerFoodExecutionTabs({ activeTab, setActiveTab }: Props) {
  return (
        <div className="flex items-center gap-1 p-2 border-b border-border/50 bg-page/30 shrink-0 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('daily')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'daily' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            <ClipboardList className="w-4 h-4" /> Daily Execution (Counts)
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'menu' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            <CalendarDays className="w-4 h-4" /> Menu Management
          </button>
          <button 
            onClick={() => setActiveTab('complaints')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'complaints' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            <MessageSquareWarning className="w-4 h-4" /> Food Complaints
          </button>
        </div>
  );
}
