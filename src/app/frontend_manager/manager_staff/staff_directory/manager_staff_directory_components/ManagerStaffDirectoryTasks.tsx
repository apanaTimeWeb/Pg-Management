// @ts-nocheck
'use client';
import React from 'react';
import { ClipboardList, CheckCircle2 } from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';
import { ManagerStaffDirectoryPlusIcon as PlusIcon } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryPlusIcon';
interface Props {  }
export default function ManagerStaffDirectoryTasks({}: Props) {
  return (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-primary flex items-center gap-2"><ClipboardList className="w-5 h-5 text-indigo-600" /> Today's Assigned Tasks</h3>
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-all flex items-center gap-1">
                    <PlusIcon size="14" /> Add Task
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Task 1 */}
                  <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-start gap-3 group">
                    <div className="mt-0.5"><CheckCircle2 className="w-5 h-5 text-gray-300 cursor-pointer hover:text-green-500" /></div>
                    <div className="flex-1">
                      <p className="font-bold text-primary">Deep clean 1st Floor common area</p>
                      <p className="text-xs text-secondary mt-1">Focus on the lounge seating and dust the windows.</p>
                    </div>
                    <span className="text-[10px] font-black uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded">High Priority</span>
                  </div>

                  {/* Task 2 */}
                  <div className="bg-green-50/50 p-4 rounded-xl border border-green-100 shadow-sm flex items-start gap-3">
                    <div className="mt-0.5"><CheckCircle2 className="w-5 h-5 text-green-500" /></div>
                    <div className="flex-1">
                      <p className="font-bold text-secondary line-through">Empty all dustbins in Floor 2</p>
                    </div>
                    <span className="text-[10px] font-black uppercase text-green-600 px-2 py-0.5">Completed</span>
                  </div>
                </div>
                
                <p className="text-xs text-secondary text-center mt-4">Tasks are reset daily at midnight.</p>
              </div>
  );
}
