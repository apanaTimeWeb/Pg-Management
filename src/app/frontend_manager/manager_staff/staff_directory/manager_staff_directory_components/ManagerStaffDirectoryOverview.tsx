// @ts-nocheck
'use client';
import React from 'react';
import { MapPin, Clock, CalendarDays, MessageSquarePlus, Lock } from 'lucide-react';
import type { Staff, StaffRole, AttendanceStatus, StaffTab } from '@/app/frontend_manager/manager_staff/staff_directory/manager_staff_directory_types/ManagerStaffDirectoryViewTypes';

interface Props { selectedStaff: Staff; }
export default function ManagerStaffDirectoryOverview({ selectedStaff }: Props) {
  return (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg"><MapPin className="w-5 h-5" /></div>
                    <div>
                      <p className="text-xs font-bold text-secondary uppercase tracking-wider">Assigned Area</p>
                      <p className="text-sm font-bold text-primary mt-0.5">{selectedStaff.assignedArea}</p>
                    </div>
                  </div>
                  <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 rounded-lg"><Clock className="w-5 h-5" /></div>
                    <div>
                      <p className="text-xs font-bold text-secondary uppercase tracking-wider">Shift Timing</p>
                      <p className="text-sm font-bold text-primary mt-0.5">{selectedStaff.shift}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-border/50 flex justify-between items-center">
                    <h3 className="font-bold text-primary flex items-center gap-2"><CalendarDays className="w-4 h-4 text-indigo-600" /> Recent Leave & Attendance</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-secondary">Currently <b>{selectedStaff.attendance}</b> today.</p>
                    <p className="text-sm text-secondary mt-1">Leaves taken this month: <b>2</b></p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 bg-card border border-border hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 px-4 py-3 rounded-xl text-sm font-bold shadow-sm transition-all flex justify-center items-center gap-2">
                    <MessageSquarePlus className="w-4 h-4" /> Add Performance Note
                  </button>
                </div>

                {/* Restricted Area Notice */}
                <div className="mt-8 p-4 bg-page border border-border rounded-xl flex items-start gap-3">
                  <div className="p-1.5 bg-card border border-border rounded-md shrink-0">
                    <Lock className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">Owner Restricted Area</h4>
                    <p className="text-xs text-secondary mt-1">Salary structure, bonuses, and termination/sensitive HR decisions are restricted to the PG Owner. As a manager, you handle operational duties and daily tracking.</p>
                  </div>
                </div>
              </div>
  );
}
