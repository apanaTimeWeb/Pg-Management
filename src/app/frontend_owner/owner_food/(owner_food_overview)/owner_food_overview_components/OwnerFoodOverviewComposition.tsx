'use client';

import { useState } from 'react';
import { OwnerComplaintsTicketsFoodFeedbackPanel } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsFoodFeedbackPanel';
import { OwnerFoodWastageMain } from '@/app/frontend_owner/owner_food/food_wastage/owner_food_wastage_components/OwnerFoodWastageMain';
import { OwnerFoodAttendancePanel } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendancePanel';
import { OwnerFoodAttendanceOptOutPanel } from '@/app/frontend_owner/owner_food/food_attendance/owner_food_attendance_components/OwnerFoodAttendanceOptOutPanel';
import { OwnerFoodMenuSampleModal } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSampleModal';
import { OwnerFoodMenuSamplePanel } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSamplePanel';
import { useOwnerFoodMenuSample } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_hooks/useOwnerFoodMenuSample';
import { OwnerInventoryItemsKitchenInventoryPanel } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_components/OwnerInventoryItemsKitchenInventoryPanel';
import { OwnerFoodOverviewHeader } from './OwnerFoodOverviewHeader';
import { OwnerFoodOverviewStatistics } from './OwnerFoodOverviewStatistics';
import { OwnerFoodOverviewTabs, type OwnerFoodOverviewTab } from './OwnerFoodOverviewTabs';

/** Routing host only: local tab state and composition of existing independent leaf exports. */
export function OwnerFoodOverviewComposition() {
  const [activeTab, setActiveTab] = useState<OwnerFoodOverviewTab>('menu');
  const { isMenuModalOpen, menuForm, openMenu, closeMenu, changeMealType, publishMenu } = useOwnerFoodMenuSample();

  return (
    <div className="w-full space-y-6">
      
      {/* Create Menu Modal Overlay */}
      {isMenuModalOpen && <OwnerFoodMenuSampleModal menuForm={menuForm} onClose={closeMenu} onPublish={publishMenu} onTypeChange={changeMealType} />}

      {/* Page Header */}
      <OwnerFoodOverviewHeader openMenu={openMenu} />

      {/* Metrics Row */}
      <OwnerFoodOverviewStatistics />

      {/* Main Content Area */}
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden min-h-[500px]">
        {/* Tabs */}
        <OwnerFoodOverviewTabs activeTab={activeTab} setActiveTab={setActiveTab} />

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
