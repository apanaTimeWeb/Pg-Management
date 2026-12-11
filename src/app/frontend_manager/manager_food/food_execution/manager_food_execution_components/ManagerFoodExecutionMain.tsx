// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';
import { COMPLAINTS } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_mocks/manager_food_execution_fixtures/manager_food_execution.fixtures';
import ManagerFoodExecutionHeader from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionHeader';
import ManagerFoodExecutionTabs from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionTabs';
import ManagerFoodExecutionDailyCounts from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionDailyCounts';
import ManagerFoodExecutionMenu from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionMenu';
import ManagerFoodExecutionComplaints from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionComplaints';
import ManagerFoodExecutionComplaintModal from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_components/ManagerFoodExecutionComplaintModal';
export default function ManagerFoodExecutionMain() {
  const [activeTab, setActiveTab] = useState<TabType>('daily');
  const [activeMeal, setActiveMeal] = useState<MealType>('Lunch');
  
  // Complaints State
  const [complaints, setComplaints] = useState(COMPLAINTS);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);

  const getMealIcon = (meal: MealType) => {
    switch (meal) {
      case 'Breakfast': return <Coffee className="w-5 h-5" />;
      case 'Lunch': return <Sun className="w-5 h-5" />;
      case 'Snacks': return <Pizza className="w-5 h-5" />;
      case 'Dinner': return <Moon className="w-5 h-5" />;
    }
  };

  const handleReviewComplaint = (complaint: any) => {
    setSelectedComplaint(complaint);
    setComplaintModalOpen(true);
  };

  const handleForwardToCook = () => {
    setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, status: 'Sent to Cook' } : c));
    setComplaintModalOpen(false);
  };

  const handleMarkResolved = () => {
    setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, status: 'Resolved' } : c));
    setComplaintModalOpen(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerFoodExecutionHeader />

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        {/* Top Navigation Tabs */}
<ManagerFoodExecutionTabs {...{ activeTab, setActiveTab }} />

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/30 p-6">
          
          {/* DAILY EXECUTION TAB */}
          {activeTab === 'daily' && (
<ManagerFoodExecutionDailyCounts {...{ activeMeal, setActiveMeal, getMealIcon }} />
          )}

          {/* MENU MANAGEMENT TAB */}
          {activeTab === 'menu' && (
<ManagerFoodExecutionMenu getMealIcon={getMealIcon} />
          )}

          {/* COMPLAINTS TAB */}
          {activeTab === 'complaints' && (
<ManagerFoodExecutionComplaints {...{ complaints, handleReviewComplaint }} />
          )}

        </div>
      </div>

      {/* Complaint Review Modal */}
      {complaintModalOpen && selectedComplaint && (
<ManagerFoodExecutionComplaintModal {...{ selectedComplaint, setComplaintModalOpen, handleForwardToCook, handleMarkResolved }} />
      )}

    </div>
  );
}