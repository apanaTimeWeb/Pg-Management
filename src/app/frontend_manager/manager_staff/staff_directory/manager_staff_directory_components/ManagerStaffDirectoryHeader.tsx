// @ts-nocheck
'use client';
import React from 'react';
import { Users } from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';

interface Props {  }
export default function ManagerStaffDirectoryHeader({}: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Users className="w-6 h-6"/>
            </div>
            Staff Operations
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage daily duties, tasks, and attendance for operational staff.</p>
        </div>
      </div>
  );
}
