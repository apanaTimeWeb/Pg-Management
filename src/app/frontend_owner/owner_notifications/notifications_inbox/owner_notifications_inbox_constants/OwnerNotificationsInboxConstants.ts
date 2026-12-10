import { UserPlus, Wallet, AlertCircle, PlaneTakeoff, MessageSquare, Wrench, Package, Users, LogOut, FileWarning } from 'lucide-react';
import type { OwnerInboxNotification } from '../owner_notifications_inbox_types/OwnerNotificationsInboxTypes';

export const MOCK_NOTIFICATIONS: OwnerInboxNotification[] = [
  { id: 1, type: 'New admission', title: 'New Student Admission', desc: 'Rohan Sharma has completed the admission process for Room 102.', time: '10 mins ago', icon: UserPlus, color: 'text-blue-500', bg: 'bg-blue-50', unread: true, channels: ['in-app', 'email'] },
  { id: 2, type: 'Payment received', title: 'Payment Received', desc: '₹12,000 rent received from Amit Kumar (Room 304).', time: '1 hour ago', icon: Wallet, color: 'text-emerald-500', bg: 'bg-emerald-50', unread: true, channels: ['in-app', 'sms', 'whatsapp'] },
  { id: 3, type: 'Rent overdue', title: 'Rent Overdue Alert', desc: '5 students have not paid rent for the current month.', time: '3 hours ago', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', unread: false, channels: ['in-app', 'push'] },
  { id: 4, type: 'Leave request', title: 'New Leave Request', desc: 'Vikram Singh requested leave from 10 Oct to 15 Oct.', time: '5 hours ago', icon: PlaneTakeoff, color: 'text-teal-500', bg: 'bg-teal-50', unread: false, channels: ['in-app', 'whatsapp'] },
  { id: 5, type: 'Complaint', title: 'New Complaint Logged', desc: 'WiFi not working on the 2nd floor.', time: 'Yesterday', icon: MessageSquare, color: 'text-orange-500', bg: 'bg-orange-50', unread: false, channels: ['in-app'] },
  { id: 6, type: 'Maintenance', title: 'Maintenance Scheduled', desc: 'AC Servicing is scheduled for tomorrow at 10 AM.', time: 'Yesterday', icon: Wrench, color: 'text-secondary', bg: 'bg-[var(--bg-overlay)]', unread: false, channels: ['in-app', 'email'] },
  { id: 7, type: 'Low stock', title: 'Low Inventory Stock', desc: 'Rice and Dal are running low in the kitchen inventory.', time: 'Yesterday', icon: Package, color: 'text-yellow-600', bg: 'bg-yellow-50', unread: false, channels: ['in-app', 'sms'] },
  { id: 8, type: 'New visitor', title: 'New Visitor Request', desc: 'Rahul (Friend) is requesting to visit Aman (Room 101).', time: '2 days ago', icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', unread: false, channels: ['in-app', 'push'] },
  { id: 9, type: 'Check-out request', title: 'Check-out Request', desc: 'Suresh has requested to check out on 30th Oct.', time: '2 days ago', icon: LogOut, color: 'text-pink-500', bg: 'bg-pink-50', unread: false, channels: ['in-app', 'email', 'whatsapp'] },
  { id: 10, type: 'Document expiry', title: 'Document Expiry Warning', desc: 'Police Verification for 3 students is expiring this week.', time: '3 days ago', icon: FileWarning, color: 'text-red-500', bg: 'bg-red-50', unread: false, channels: ['in-app', 'email'] },
];

export const INBOX_CATEGORIES = [
                { name: 'Admissions & Checkouts', icon: UserPlus },
                { name: 'Payments & Dues', icon: Wallet },
                { name: 'Leaves & Visitors', icon: Users },
                { name: 'Complaints & Maint.', icon: Wrench },
                { name: 'Inventory Alerts', icon: Package },
                { name: 'System & Documents', icon: FileWarning },
] as const;
