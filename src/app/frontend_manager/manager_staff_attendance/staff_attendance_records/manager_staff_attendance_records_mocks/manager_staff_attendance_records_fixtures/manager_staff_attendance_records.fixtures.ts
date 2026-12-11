import type { AttendanceRecord } from '../../manager_staff_attendance_records_types/ManagerStaffAttendanceRecordsTypes';

export function createManagerStaffAttendanceRecords(): AttendanceRecord[] {
  return [
        { id: 'EMP-01', name: 'Ramesh (Electrician)', role: 'Maintenance', status: 'Unmarked' },
        { id: 'EMP-02', name: 'Sita Devi', role: 'Cook', status: 'Unmarked' },
        { id: 'EMP-03', name: 'Mohan Singh', role: 'Guard', status: 'Unmarked' },
        { id: 'EMP-04', name: 'Sunita', role: 'Cleaner', status: 'Unmarked' },
      ];
}
