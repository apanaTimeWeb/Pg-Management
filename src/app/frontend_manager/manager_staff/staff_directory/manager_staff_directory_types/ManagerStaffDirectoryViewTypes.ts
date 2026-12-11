export type StaffRole = 'Cleaner' | 'Cook' | 'Maintenance' | 'Guard';
export type AttendanceStatus = 'Present' | 'Absent' | 'On Leave' | 'Not Marked';

export interface Staff {
  id: string;
  name: string;
  role: StaffRole;
  mobile: string;
  assignedArea: string;
  attendance: AttendanceStatus;
  shift: string;
  status: 'Active' | 'Inactive';
}
export type StaffTab = 'overview' | 'duties' | 'tasks';
