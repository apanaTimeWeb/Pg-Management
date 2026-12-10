import { History, ShieldAlert, UserCheck, Banknote, LogOut, FileEdit, Coffee, UserX, Wrench } from 'lucide-react';
import type { OwnerAuditActivity } from '../owner_audit_logs_types/OwnerAuditLogsTypes';

// Mock Data representing different types of audit logs
export const MOCK_ACTIVITIES: OwnerAuditActivity[] = [
  { id: 1, who: 'Rahul (Manager)', role: 'Manager', action: 'Approved Leave', module: 'Leave / Outing', record: 'Aman Singh (Room 101)', date: 'Oct 03, 2026 - 10:30 AM', status: 'Success', icon: UserCheck, color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-200' },
  { id: 2, who: 'Rajesh (Owner)', role: 'Owner', action: 'Payment Collected', module: 'Fees & Payments', record: '₹5,000 from Ravi Kumar', date: 'Oct 03, 2026 - 09:15 AM', status: 'Success', icon: Banknote, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { id: 3, who: 'Vikram (Manager)', role: 'Manager', action: 'Student Checked Out', module: 'Check-in / Check-out', record: 'Mohit (Room 205, Bed A)', date: 'Oct 02, 2026 - 06:00 PM', status: 'Important', icon: UserX, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
  { id: 4, who: 'Ramesh (Cook)', role: 'Cook', action: 'Updated Menu', module: 'Mess / Food', record: 'Dinner Menu changed to Paneer', date: 'Oct 02, 2026 - 04:30 PM', status: 'Success', icon: Coffee, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 5, who: 'Rahul (Manager)', role: 'Manager', action: 'Fee Edited', module: 'Fees & Payments', record: 'Invoice #INV-2024 reduced by ₹500', date: 'Oct 01, 2026 - 11:20 AM', status: 'Warning', icon: FileEdit, color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  { id: 6, who: 'Unknown Device', role: 'System', action: 'Failed Login', module: 'Security', record: 'Invalid password attempt', date: 'Oct 01, 2026 - 02:15 AM', status: 'Failed', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-200' },
  { id: 7, who: 'Amit (Maintenance)', role: 'Staff', action: 'Complaint Closed', module: 'Complaints', record: 'Ticket #402 - Fan Fixed', date: 'Sep 30, 2026 - 02:00 PM', status: 'Success', icon: Wrench, color: 'text-teal-500', bg: 'bg-teal-50', border: 'border-teal-200' },
  { id: 8, who: 'Rajesh (Owner)', role: 'Owner', action: 'Password Change', module: 'Security', record: 'Account Password updated', date: 'Sep 30, 2026 - 09:00 PM', status: 'Important', icon: ShieldAlert, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
  { id: 9, who: 'Rajesh (Owner)', role: 'Owner', action: 'Logout', module: 'Security', record: 'MacBook Safari', date: 'Sep 30, 2026 - 08:30 PM', status: 'Success', icon: LogOut, color: 'text-[var(--text-disabled)]', bg: 'bg-[var(--bg-overlay)]', border: 'border-border' },
  { id: 10, who: 'System', role: 'System', action: 'Active Session', module: 'Security', record: 'New login from iPhone 13', date: 'Sep 29, 2026 - 10:00 AM', status: 'Important', icon: History, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
];

export const AUDIT_MODULE_OPTIONS = [
  { value: 'All', label: 'All Modules' },
  { value: 'Security', label: 'Security' },
  { value: 'Leave / Outing', label: 'Leave / Outing' },
  { value: 'Fees & Payments', label: 'Fees & Payments' },
  { value: 'Check-in / Check-out', label: 'Check-in / Check-out' },
  { value: 'Mess / Food', label: 'Mess / Food' },
  { value: 'Complaints', label: 'Complaints' },
] as const;
