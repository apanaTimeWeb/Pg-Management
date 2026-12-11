'use client';
import { useState } from 'react';
import type { AttendanceRecord, AttendanceStatus } from '../manager_staff_attendance_records_types/ManagerStaffAttendanceRecordsTypes';

export function useManagerStaffAttendanceRecords() {
  const [staff, setStaff] = useState<AttendanceRecord[]>([]);

  const markStaffAttendance = (id: string, status: AttendanceStatus) => {
    // Currently only local state update as there's no staff attendance API yet
    setStaff(prev => prev.map(s => s.id === id ? { ...s, status, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) } : s));
  };

  return { staff, setStaff, markStaffAttendance };
}
