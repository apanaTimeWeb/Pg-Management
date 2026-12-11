import type { StudentData } from '@/app/frontend_manager/manager_students/students_check_in/manager_students_check_in_types/ManagerStudentsCheckInProcessTypes';
// Existing demonstration process lists; not authoritative admission records.
export const CHECKIN_LIST: StudentData[] = [
  { id: 'ADM-201', name: 'Rohan Gupta', room: '102', bed: 'B', status: 'Approved Admission' },
  { id: 'ADM-202', name: 'Suraj Verma', room: '205', bed: 'A', status: 'Approved Admission' },
];

export const CHECKOUT_LIST: StudentData[] = [
  { id: 'ST-045', name: 'Vikas Singh', room: '304', bed: 'A', status: 'Notice Period' },
  { id: 'ST-046', name: 'Amit Kumar', room: '105', bed: 'B', status: 'Check-out Requested' },
];

