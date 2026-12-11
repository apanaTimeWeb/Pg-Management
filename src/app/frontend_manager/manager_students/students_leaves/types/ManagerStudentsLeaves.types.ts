export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Active Outing' | 'Returned' | 'Overdue Return';

export interface LeaveRequest {
  id: string;
  student: string;
  room: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  destination: string;
  contact: string;
  expectedReturn: string;
  status: LeaveStatus;
  isEmergency?: boolean;
  auditNote?: string;
}

