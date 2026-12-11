// @ts-nocheck
'use client';
import React from 'react';
import { Lock, CheckCircle2, XCircle, Clock, CalendarOff } from 'lucide-react';
import type { AttendanceRecord, AttendanceStatus } from '../manager_staff_attendance_records_types/ManagerStaffAttendanceRecordsTypes';

interface Props { filteredStaff: AttendanceRecord[]; handleStaffStatusChange: (id: string, status: AttendanceStatus) => void; }
export function ManagerStaffAttendanceRecordsPanel({ filteredStaff, handleStaffStatusChange }: Props) {
  return (
            <div className="animate-in fade-in duration-300">
              
              <div className="p-4 bg-gray-900 text-white flex items-start gap-3 sticky top-0 z-10">
                <Lock className="w-5 h-5 shrink-0 mt-0.5 text-indigo-300" />
                <div>
                  <h4 className="font-bold text-sm">Owner Restricted Area</h4>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">As a manager, you can mark daily attendance (Present/Absent/Late) for operational staff. However, <b className="text-white">salary calculations, deductions, and payouts</b> remain restricted and are managed directly by the Owner.</p>
                </div>
              </div>

              <div className="p-4 space-y-3 mt-2">
                {filteredStaff.map(emp => (
                  <div key={emp.id} className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-primary truncate">{emp.name}</h4>
                        <span className="text-xs font-bold text-secondary bg-page px-2 py-0.5 rounded border border-border">{emp.role}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        {emp.time && <span className="text-xs font-medium text-secondary">Marked at: {emp.time}</span>}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={() => handleStaffStatusChange(emp.id, 'Present')}
                        className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg border-2 transition-all ${emp.status === 'Present' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-page border-transparent text-secondary hover:border-green-200 hover:bg-green-50/50'}`}
                      >
                        <CheckCircle2 className="w-5 h-5 mb-0.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Present</span>
                      </button>
                      <button 
                        onClick={() => handleStaffStatusChange(emp.id, 'Absent')}
                        className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg border-2 transition-all ${emp.status === 'Absent' ? 'bg-red-50 border-red-500 text-red-700' : 'bg-page border-transparent text-secondary hover:border-red-200 hover:bg-red-50/50'}`}
                      >
                        <XCircle className="w-5 h-5 mb-0.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Absent</span>
                      </button>
                      <button 
                        onClick={() => handleStaffStatusChange(emp.id, 'Late')}
                        className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg border-2 transition-all ${emp.status === 'Late' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-page border-transparent text-secondary hover:border-orange-200 hover:bg-orange-50/50'}`}
                      >
                        <Clock className="w-5 h-5 mb-0.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Late</span>
                      </button>
                      <button 
                        onClick={() => handleStaffStatusChange(emp.id, 'Leave')}
                        className={`flex flex-col items-center justify-center w-16 py-1.5 rounded-lg border-2 transition-all ${emp.status === 'Leave' ? 'bg-purple-50 border-purple-500 text-purple-700' : 'bg-page border-transparent text-secondary hover:border-purple-200 hover:bg-purple-50/50'}`}
                      >
                        <CalendarOff className="w-5 h-5 mb-0.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Leave</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
  );
}
