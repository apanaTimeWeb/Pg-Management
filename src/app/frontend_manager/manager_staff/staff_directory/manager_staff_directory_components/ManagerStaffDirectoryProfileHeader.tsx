// @ts-nocheck
'use client';
import React from 'react';
import { Phone, Briefcase, UserCheck } from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';

interface Props { selectedStaff: Staff; getRoleIcon: (role: StaffRole) => React.ReactNode; markAttendance: (staffId: string, status: 'Present' | 'Absent' | 'On Leave') => void; }
export default function ManagerStaffDirectoryProfileHeader({ selectedStaff, getRoleIcon, markAttendance }: Props) {
  return (
          <div className="p-6 border-b border-border/50 bg-page/30 shrink-0 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full -mr-10 -mt-10"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-card rounded-2xl border-2 border-indigo-100 dark:border-indigo-900/40 flex items-center justify-center shadow-sm text-indigo-600 dark:text-indigo-400">
                  {getRoleIcon(selectedStaff.role)}
                </div>
                <div>
                  <h2 className="text-xl font-black text-primary flex items-center gap-2">
                    {selectedStaff.name} 
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-md text-xs font-bold border border-green-200">{selectedStaff.status}</span>
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm font-medium text-secondary">
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {selectedStaff.mobile}</span>
                    <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {selectedStaff.role}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => {
                    const status = window.prompt("Enter status (Present, Absent, On Leave):", "Present");
                    if (status && ['Present', 'Absent', 'On Leave'].includes(status)) {
                      markAttendance(selectedStaff.id, status as any);
                    }
                  }}
                  className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-all"
                >
                  <UserCheck className="w-4 h-4" /> Mark Attendance
                </button>
              </div>
            </div>
          </div>
  );
}
