import { DoorOpen, UserCheck, MessageSquare, Users, BedDouble, FileText } from 'lucide-react';
import type { ManagerDashboardActivityHistoryLog } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_types/ManagerDashboardActivityHistoryTypes';

// Existing demonstration audit logs. Not an authoritative audit record.
export const auditLogs: ManagerDashboardActivityHistoryLog[] = [
  {
    id: 'AL-1001',
    dateTime: '2026-10-03T10:45:00',
    action: 'Approved Student Leave',
    module: 'Leave / Outing',
    moduleIcon: <DoorOpen className="w-4 h-4" />,
    target: 'Rahul Verma (Room 101)',
    status: 'Success',
    details: 'Approved weekend leave for family visit.'
  },
  {
    id: 'AL-1002',
    dateTime: '2026-10-03T09:30:00',
    action: 'Marked Staff Attendance',
    module: 'Attendance',
    moduleIcon: <UserCheck className="w-4 h-4" />,
    target: 'Morning Shift Staff (5)',
    status: 'Success',
    details: 'Bulk attendance marked via dashboard.'
  },
  {
    id: 'AL-1003',
    dateTime: '2026-10-02T16:15:00',
    action: 'Closed Complaint',
    module: 'Complaints',
    moduleIcon: <MessageSquare className="w-4 h-4" />,
    target: 'C-984 (Plumbing Issue)',
    status: 'Success',
    details: 'Resolved by maintenance team.'
  },
  {
    id: 'AL-1004',
    dateTime: '2026-10-02T14:20:00',
    action: 'Recorded Visitor Entry',
    module: 'Visitors',
    moduleIcon: <Users className="w-4 h-4" />,
    target: 'Mr. Sharma (Visitor for Room 204)',
    status: 'Success',
    details: 'ID proof verified and gate pass issued.'
  },
  {
    id: 'AL-1005',
    dateTime: '2026-10-01T11:10:00',
    action: 'Transferred Student',
    module: 'Check-in / Check-out',
    moduleIcon: <BedDouble className="w-4 h-4" />,
    target: 'Amit Kumar (101 → 105)',
    status: 'Success',
    details: 'Transferred based on request for AC room.'
  },
  {
    id: 'AL-1006',
    dateTime: '2026-10-01T09:05:00',
    action: 'Failed Check-in Attempt',
    module: 'Check-in / Check-out',
    moduleIcon: <FileText className="w-4 h-4" />,
    target: 'Suresh Das',
    status: 'Failed',
    details: 'Document verification failed.'
  },
];
