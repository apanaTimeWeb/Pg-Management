import type { Notification } from '../../manager_notifications_inbox_types/ManagerNotificationsInboxTypes';

export const DUMMY_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'Emergency',
    title: 'Emergency: Fire Alarm Triggered',
    description: 'Fire alarm triggered in Block B, Floor 2. Please check immediately.',
    timestamp: '2026-10-03T18:05:00',
    isRead: false,
    priority: 'critical'
  },
  {
    id: 'n2',
    type: 'Admission',
    title: 'New Admission Application',
    description: 'Rahul Sharma has submitted a new admission request for a Double Sharing AC Room.',
    timestamp: '2026-10-03T17:30:00',
    isRead: false,
    priority: 'medium'
  },
  {
    id: 'n3',
    type: 'Leave',
    title: 'Pending Leave Request',
    description: 'Amit Kumar (Room 105) requested leave from 5 Oct to 8 Oct. Approval required.',
    timestamp: '2026-10-03T16:15:00',
    isRead: true,
    priority: 'medium'
  },
  {
    id: 'n4',
    type: 'Visitor',
    title: 'New Visitor Request',
    description: 'Visitor request pending for Suresh (Room 201) at the front gate.',
    timestamp: '2026-10-03T15:45:00',
    isRead: false,
    priority: 'low'
  },
  {
    id: 'n5',
    type: 'Complaint',
    title: 'New Complaint Registered',
    description: 'AC not working in Room 304. Raised by Vikas Singh.',
    timestamp: '2026-10-03T14:20:00',
    isRead: true,
    priority: 'high'
  },
  {
    id: 'n6',
    type: 'Maintenance',
    title: 'Maintenance Update',
    description: 'Plumbing issue in Room 102 has been resolved by staff.',
    timestamp: '2026-10-03T11:10:00',
    isRead: true,
    priority: 'low'
  },
  {
    id: 'n7',
    type: 'Payment',
    title: 'Payment Overdue Alert',
    description: '5 students have overdue rent payments exceeding 3 days.',
    timestamp: '2026-10-03T10:00:00',
    isRead: false,
    priority: 'high'
  },
  {
    id: 'n8',
    type: 'Inventory',
    title: 'Low Stock Alert',
    description: 'Hand Wash Refill stock is critically low (2 units remaining).',
    timestamp: '2026-10-02T18:00:00',
    isRead: true,
    priority: 'medium'
  },
  {
    id: 'n9',
    type: 'Food',
    title: 'Food Quality Complaint',
    description: 'Multiple students reported issues with dinner quality yesterday.',
    timestamp: '2026-10-02T09:30:00',
    isRead: true,
    priority: 'high'
  },
  {
    id: 'n10',
    type: 'CheckOut',
    title: 'Check-out Pending',
    description: 'Suresh Patel (Room 405) is scheduled for check-out today.',
    timestamp: '2026-10-02T08:00:00',
    isRead: true,
    priority: 'medium'
  }
];
