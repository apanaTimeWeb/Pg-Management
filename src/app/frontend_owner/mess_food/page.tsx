// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { OwnerComplaintsTicketsFoodFeedbackPanel } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsFoodFeedbackPanel';
import { OwnerComplaintsTicketsFoodFeedbackKpi } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsFoodFeedbackKpi';
import { OwnerFoodMenuPlannedKpi } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuPlannedKpi';
import { OwnerFoodWastageMain } from '@/app/frontend_owner/owner_food/food_wastage/owner_food_wastage_components/OwnerFoodWastageMain';
import { OwnerFoodAttendancePanel } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendancePanel';
import { OwnerFoodAttendanceOptOutPanel } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendanceOptOutPanel';
import { OwnerFoodAttendanceKpis } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendanceKpis';
import { OwnerFoodMenuSampleModal } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSampleModal';
import { OwnerFoodMenuSamplePanel } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSamplePanel';
import { useOwnerFoodMenuSample } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_hooks/useOwnerFoodMenuSample';
import { OwnerInventoryItemsKitchenInventoryPanel } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_components/OwnerInventoryItemsKitchenInventoryPanel';
import { Package, UtensilsCrossed, CalendarDays, CheckCircle2, XCircle, Plus, ChevronRight, User, Search, Filter, AlertTriangle, MessageSquare, Flame, Coffee, X, Edit3 } from 'lucide-react';

export default function MessFoodPage() {
  const [activeTab, setActiveTab] = useState<'menu' | 'attendance' | 'complaints' | 'inventory' | 'wastage'>('menu');
  const { isMenuModalOpen, menuForm, openMenu, closeMenu, changeMealType, publishMenu } = useOwnerFoodMenuSample();

  return (
    <div className="w-full space-y-6">
      
      {/* Create Menu Modal Overlay */}
      {isMenuModalOpen && <OwnerFoodMenuSampleModal menuForm={menuForm} onClose={closeMenu} onPublish={publishMenu} onTypeChange={changeMealType} />}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <UtensilsCrossed className="w-7 h-7 text-[#F5A623]" />
            Mess & Food Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Plan menus, track daily meal attendance, and handle food feedback.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={openMenu}
            className="flex items-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Menu
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <OwnerFoodMenuPlannedKpi />
        <OwnerFoodAttendanceKpis />
        <OwnerComplaintsTicketsFoodFeedbackKpi />
      </div>

      {/* Main Content Area */}
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden min-h-[500px]">
        {/* Tabs */}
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

        {activeTab === 'menu' && <OwnerFoodMenuSamplePanel />}

        {activeTab === 'attendance' && <OwnerFoodAttendancePanel />}

        {activeTab === 'complaints' && (
          <div className="p-5 animate-in fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Complaints Panel */}
              <OwnerComplaintsTicketsFoodFeedbackPanel />

              {/* Opt-out Panel */}
              <OwnerFoodAttendanceOptOutPanel />

            </div>
          </div>
        )}

        {activeTab === 'inventory' && <OwnerInventoryItemsKitchenInventoryPanel />}

        {activeTab === 'wastage' && <OwnerFoodWastageMain />}

      </div>
    </div>
  );
}
