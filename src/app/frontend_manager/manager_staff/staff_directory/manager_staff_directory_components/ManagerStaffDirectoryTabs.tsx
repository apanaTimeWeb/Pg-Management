// @ts-nocheck
'use client';
import React from 'react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';

interface Props { activeTab: StaffTab; setActiveTab: (value: StaffTab) => void; }
export default function ManagerStaffDirectoryTabs({ activeTab, setActiveTab }: Props) {
  return (
          <div className="flex items-center px-6 border-b border-border/50 bg-card shrink-0">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-secondary hover:text-primary'}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('duties')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'duties' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-secondary hover:text-primary'}`}
            >
              Duty Schedule
            </button>
            <button 
              onClick={() => setActiveTab('tasks')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'tasks' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-secondary hover:text-primary'}`}
            >
              Daily Tasks
            </button>
          </div>
  );
}
