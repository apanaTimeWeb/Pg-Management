// @ts-nocheck
'use client';
import React from 'react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';
import { ManagerStaffDirectoryPlusIcon as PlusIcon } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_components/ManagerStaffDirectoryPlusIcon';
interface Props { selectedStaff: Staff; }
export default function ManagerStaffDirectoryDuties({ selectedStaff }: Props) {
  return (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-primary">Current Duty Assignment</h3>
                  <button className="text-indigo-600 text-sm font-bold hover:underline">Edit Schedule</button>
                </div>

                <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <div>
                      <p className="font-bold text-primary">Primary Responsibility</p>
                      <p className="text-sm text-secondary mt-1">{selectedStaff.role} duties for {selectedStaff.assignedArea}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border/50">
                    <div>
                      <p className="font-bold text-primary">Reporting Time</p>
                      <p className="text-sm text-secondary mt-1">07:00 AM</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-primary">Weekly Off</p>
                      <p className="text-sm text-secondary mt-1">Tuesday</p>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-card border-2 border-dashed border-indigo-200 dark:border-indigo-800/50 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 px-4 py-4 rounded-xl text-sm font-bold transition-all flex justify-center items-center gap-2">
                  <PlusIcon /> Assign Temporary Duty / Shift Override
                </button>
              </div>
  );
}
