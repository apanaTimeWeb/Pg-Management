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
