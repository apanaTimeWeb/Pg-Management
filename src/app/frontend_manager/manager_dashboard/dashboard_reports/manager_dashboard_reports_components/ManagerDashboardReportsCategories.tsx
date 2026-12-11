'use client';

import type { ReactNode } from 'react';
import { Users, Bed, CalendarCheck, IndianRupee, DoorOpen, MessageSquare, Utensils, Package, ChevronRight } from 'lucide-react';
import type { ReportCategory } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_types/ManagerDashboardReportsTypes';

const categories: { id: ReportCategory, icon: ReactNode, label: string }[] = [
  { id: 'Students', icon: <Users className="w-5 h-5" />, label: 'Student Reports' },
  { id: 'Occupancy', icon: <Bed className="w-5 h-5" />, label: 'Occupancy' },
  { id: 'Attendance', icon: <CalendarCheck className="w-5 h-5" />, label: 'Attendance' },
  { id: 'Fees', icon: <IndianRupee className="w-5 h-5" />, label: 'Fees & Dues' },
  { id: 'Leave', icon: <DoorOpen className="w-5 h-5" />, label: 'Leave & Outing' },
  { id: 'Complaints', icon: <MessageSquare className="w-5 h-5" />, label: 'Complaints' },
  { id: 'Mess', icon: <Utensils className="w-5 h-5" />, label: 'Mess & Food' },
  { id: 'Inventory', icon: <Package className="w-5 h-5" />, label: 'Inventory' },
];

export function ManagerDashboardReportsCategories({ activeCategory, setActiveCategory }: { activeCategory: ReportCategory; setActiveCategory: (value: ReportCategory) => void }) {
  return (
        <div className="lg:col-span-1 space-y-2">
          {categories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all ${
                activeCategory === cat.id 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-card text-secondary hover:bg-page border border-border/50'
              }`}
            >
              <div className="flex items-center gap-3">
                {cat.icon}
                {cat.label}
              </div>
              {activeCategory === cat.id && <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>
          ))}
        </div>
  );
}
