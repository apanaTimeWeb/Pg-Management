import { useState, useEffect, useCallback } from 'react';
import { useManagerStaffAttendanceRecords } from '@/app/frontend_manager/manager_staff_attendance/staff_attendance_records/manager_staff_attendance_records_hooks/useManagerStaffAttendanceRecords';
import { createManagerStaffAttendanceRecords } from '@/app/frontend_manager/manager_staff_attendance/staff_attendance_records/manager_staff_attendance_records_mocks/manager_staff_attendance_records_fixtures/manager_staff_attendance_records.fixtures';
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';

export type AttendanceStatus = 'Present' | 'Absent' | 'Leave' | 'Late' | 'Unmarked';

export interface AttendanceRecord {
  id: string;
  name: string;
  room?: string;
  role?: string;
  status: AttendanceStatus;
  time?: string;
  note?: string;
  studentId?: string;
}

export function useManagerStudentsAttendance(selectedPropertyId: string | null, ctxLoading: boolean, managerId: string = 'manager-1') {
  const [students, setStudents] = useState<AttendanceRecord[]>([]);
  const { staff, setStaff, markStaffAttendance } = useManagerStaffAttendanceRecords();
  const [loading, setLoading] = useState(true);

  const fetchAttendance = useCallback(() => {
    if (ctxLoading) return;
    if (!selectedPropertyId) {
      setStudents([]);
      setStaff([]);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    try {
      // 1. Fetch Students
      const allStudents = api.managerOperations.listStudents(selectedPropertyId);
      const todayAtt = api.managerOperations.listStudentAttendanceToday(selectedPropertyId);
      
      const mappedStudents: AttendanceRecord[] = allStudents.map((s: any) => {
        const att = todayAtt.find((a: any) => a.studentId === s.profile.id);
        
        let statusStr: AttendanceStatus = 'Unmarked';
        if (s.profile.status === 'leave') {
          statusStr = 'Leave';
        } else if (att) {
          if (['Present', 'Absent', 'Late', 'Leave'].includes(att.status as string)) {
            statusStr = att.status as AttendanceStatus;
          }
        }
        
        return {
          id: s.profile.id, // Using profile.id as unique row ID
          studentId: s.profile.id,
          name: s.user.name || 'Unknown',
          room: s.roomNumber || 'Unassigned',
          status: statusStr,
          time: att?.createdAt ? new Date(att.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : undefined,
          note: s.profile.status === 'leave' ? 'On Leave' : undefined,
        };
      });
      setStudents(mappedStudents);

      // 2. Fetch Staff (Currently mocked as they are usually tied to OwnerStaff API)
      // Since managerOperations doesn't have listStaff, we'll use a dynamic mock for now
      setStaff(createManagerStaffAttendanceRecords());
      
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  }, [ctxLoading, selectedPropertyId]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  const markStudentAttendance = (studentId: string, status: AttendanceStatus) => {
    if (!selectedPropertyId) return;
    try {
      api.managerOperations.markStudentAttendance(studentId, selectedPropertyId, status as any, managerId);
      setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) } : s));
    } catch (error) {
      console.error("Failed to mark attendance", error);
    }
  };

  const markAllStudentsPresent = () => {
    if (!selectedPropertyId) return;
    students.forEach(s => {
      if (s.status === 'Unmarked') {
        api.managerOperations.markStudentAttendance(s.studentId!, selectedPropertyId, 'Present', managerId);
      }
    });
    setStudents(prev => prev.map(s => s.status === 'Unmarked' ? { ...s, status: 'Present', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) } : s));
  };

  return { students, staff, loading, markStudentAttendance, markStaffAttendance, markAllStudentsPresent };
}
