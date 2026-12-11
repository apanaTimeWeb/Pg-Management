// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { 
  Bell, Search, Filter, CheckCircle2, Trash2, MailOpen, AlertTriangle, 
  UserPlus, DoorOpen, Users, MessageSquare, Wrench, IndianRupee, 
  LogIn, LogOut, Package, Utensils, FileText, MoreVertical, X
} from 'lucide-react';

import type { ManagerNotification, NotificationType } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_types/ManagerNotificationsInboxTypes';
import { useManagerNotificationsInbox } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_hooks/useManagerNotificationsInbox';
import ManagerNotificationsInboxHeader from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_components/ManagerNotificationsInboxHeader';
import ManagerNotificationsInboxFilters from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_components/ManagerNotificationsInboxFilters';
import ManagerNotificationsInboxList from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_components/ManagerNotificationsInboxList';
import ManagerNotificationsInboxDetails from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_components/ManagerNotificationsInboxDetails';

const getIconForType = (type: NotificationType) => {
  switch (type) {
    case 'Emergency': return <AlertTriangle className="w-5 h-5" />;
    case 'Admission': return <UserPlus className="w-5 h-5" />;
    case 'Leave': return <DoorOpen className="w-5 h-5" />;
    case 'Visitor': return <Users className="w-5 h-5" />;
    case 'Complaint': return <MessageSquare className="w-5 h-5" />;
    case 'Maintenance': return <Wrench className="w-5 h-5" />;
    case 'Payment': return <IndianRupee className="w-5 h-5" />;
    case 'CheckIn': return <LogIn className="w-5 h-5" />;
    case 'CheckOut': return <LogOut className="w-5 h-5" />;
    case 'Inventory': return <Package className="w-5 h-5" />;
    case 'Food': return <Utensils className="w-5 h-5" />;
    case 'Notice': return <FileText className="w-5 h-5" />;
    default: return <Bell className="w-5 h-5" />;
  }
};

const getColorForType = (type: NotificationType, priority: string) => {
  if (type === 'Emergency' || priority === 'critical') return 'bg-red-100 text-red-600 border-red-200';
  if (priority === 'high') return 'bg-orange-100 text-orange-600 border-orange-200';
  if (type === 'Admission' || type === 'CheckIn' || type === 'Payment') return 'bg-green-100 text-green-600 border-green-200';
  return 'bg-indigo-100 text-indigo-600 border-indigo-200';
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return 'Yesterday';
  return `${diffInDays} days ago`;
};


export default function ManagerNotificationsInboxMain() {
  const { loading, notifications, markAsRead, markAllAsRead, deleteNotification: deleteNotif, clearAllNotifications: clearAllNotifs } = useManagerNotificationsInbox();
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedNotification, setSelectedNotification] = useState<ManagerNotification | null>(null);

  // Actions
  const handleMarkAsRead = (id: string, e?: React.MouseEvent) => {
    if(e) e.stopPropagation();
    markAsRead(id);
  };

  const deleteNotification = (id: string, e?: React.MouseEvent) => {
    if(e) e.stopPropagation();
    deleteNotif(id);
    if (selectedNotification?.id === id) setSelectedNotification(null);
  };

  const clearAllNotifications = () => {
    if(window.confirm('Are you sure you want to clear all notifications?')) {
      clearAllNotifs();
      setSelectedNotification(null);
    }
  };

  const openNotification = (notification: ManagerNotification) => {
    setSelectedNotification(notification);
    if (!notification.isRead) {
      markAsRead(notification.id);
    }
  };

  // Filtering
  const filteredNotifications = notifications.filter(n => {
    const matchesType = filterType === 'All' || n.type === filterType;
    const matchesStatus = filterStatus === 'All' 
                          ? true 
                          : filterStatus === 'Unread' ? !n.isRead : n.isRead;
    return matchesType && matchesStatus;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerNotificationsInboxHeader {...{ unreadCount, notifications, markAllAsRead, clearAllNotifications }} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Notifications List (Left Side) */}
        <div className="lg:col-span-2 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          
          {/* Filters */}
<ManagerNotificationsInboxFilters {...{ filterStatus, setFilterStatus, filterType, setFilterType }} />

          {/* List */}
<ManagerNotificationsInboxList {...{ filteredNotifications, selectedNotification, openNotification, markAsRead, deleteNotification, formatTimeAgo, getColorForType, getIconForType }} />
        </div>

        {/* Notification Details (Right Side) */}
<ManagerNotificationsInboxDetails {...{ selectedNotification, setSelectedNotification, deleteNotification, getColorForType, getIconForType }} />

      </div>
    </div>
  );
}
