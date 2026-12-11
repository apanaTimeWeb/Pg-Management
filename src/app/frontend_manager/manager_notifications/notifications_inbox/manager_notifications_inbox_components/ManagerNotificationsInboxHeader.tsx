// @ts-nocheck
'use client';
import React from 'react';
import { Bell, CheckCircle2, Trash2 } from 'lucide-react';
import type { ManagerNotification, NotificationType } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_types/ManagerNotificationsInboxTypes';
interface Props { unreadCount: number; notifications: ManagerNotification[]; markAllAsRead: () => void; clearAllNotifications: () => void; }
export default function ManagerNotificationsInboxHeader({ unreadCount, notifications, markAllAsRead, clearAllNotifications }: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600 relative">
              <Bell className="w-6 h-6"/>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              )}
            </div>
            Notifications
            {unreadCount > 0 && (
              <span className="px-2.5 py-1 bg-red-100 text-red-700 text-sm rounded-full font-bold">
                {unreadCount} New
              </span>
            )}
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Important operational alerts and updates.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 bg-page text-secondary border border-border/60 hover:text-primary hover:bg-page/80 px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-all disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" /> Mark All Read
          </button>
          <button 
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-all disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>
      </div>
  );
}
