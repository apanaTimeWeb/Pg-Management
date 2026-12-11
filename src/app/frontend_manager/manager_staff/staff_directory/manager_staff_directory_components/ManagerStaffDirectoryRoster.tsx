// @ts-nocheck
'use client';
import React from 'react';
import { Search } from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';

interface Props { loading: boolean; uiStaff: Staff[]; searchTerm: string; setSearchTerm: (value: string) => void; selectedStaff: Staff | null; setSelectedStaff: (value: Staff) => void; getRoleIcon: (role: StaffRole) => React.ReactNode; getAttendanceBadge: (status: AttendanceStatus) => React.ReactNode; }
export default function ManagerStaffDirectoryRoster({ loading, uiStaff, searchTerm, setSearchTerm, selectedStaff, setSelectedStaff, getRoleIcon, getAttendanceBadge }: Props) {
  return (
        <div className="lg:col-span-1 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          <div className="p-4 border-b border-border/50 bg-page/30 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input 
                type="text" 
                placeholder="Search staff by name or role..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {loading ? (
              <div className="flex justify-center p-4">
                <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              uiStaff.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.role.toLowerCase().includes(searchTerm.toLowerCase())).map(staff => (
                <div 
                  key={staff.id}
                  onClick={() => setSelectedStaff(staff)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    selectedStaff?.id === staff.id 
                      ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                      : 'bg-transparent border border-transparent hover:bg-page/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-page border border-border flex items-center justify-center shrink-0">
                      {getRoleIcon(staff.role)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-primary truncate pr-2">{staff.name}</h4>
                        {getAttendanceBadge(staff.attendance)}
                      </div>
                      <p className="text-xs text-secondary mt-0.5">{staff.role} • {staff.shift.split(' ')[0]}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
  );
}
