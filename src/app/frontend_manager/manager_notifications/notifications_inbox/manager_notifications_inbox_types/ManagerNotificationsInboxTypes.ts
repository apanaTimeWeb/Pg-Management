export type NotificationType = 'Emergency' | 'Admission' | 'Leave' | 'Visitor' | 'Complaint' | 'Maintenance' | 'Payment' | 'CheckIn' | 'CheckOut' | 'Inventory' | 'Food' | 'Notice';

export interface ManagerNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}
