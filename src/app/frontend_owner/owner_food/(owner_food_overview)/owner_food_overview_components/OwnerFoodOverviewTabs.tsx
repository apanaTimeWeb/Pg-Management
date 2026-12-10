'use client';

import { CalendarDays, User, Package, AlertTriangle, MessageSquare } from 'lucide-react';

export type OwnerFoodOverviewTab = 'menu' | 'attendance' | 'complaints' | 'inventory' | 'wastage';

/** Original local tab selectors; no business data or state. */
export function OwnerFoodOverviewTabs({ activeTab, setActiveTab }: { activeTab: OwnerFoodOverviewTab; setActiveTab: (tab: OwnerFoodOverviewTab) => void }) {
  return (
        <div className="flex border-b border-border/50 bg-page/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'menu' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <CalendarDays className="w-4 h-4" /> Menu Planning
          </button>
          <button 
            onClick={() => setActiveTab('attendance')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'attendance' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <User className="w-4 h-4" /> Meal Attendance
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'inventory' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <Package className="w-4 h-4" /> Kitchen Inventory
          </button>
          <button 
            onClick={() => setActiveTab('wastage')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'wastage' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <AlertTriangle className="w-4 h-4" /> Food Wastage
          </button>
          <button 
            onClick={() => setActiveTab('complaints')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'complaints' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <MessageSquare className="w-4 h-4" /> Feedback
          </button>
        </div>
  );
}
