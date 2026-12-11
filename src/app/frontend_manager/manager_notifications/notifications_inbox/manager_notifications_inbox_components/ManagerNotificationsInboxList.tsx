'use client';
import React from 'react';
import { Bell, MailOpen, Trash2 } from 'lucide-react';
import type { ManagerNotification, NotificationType } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_types/ManagerNotificationsInboxTypes';
interface Props { filteredNotifications: ManagerNotification[]; selectedNotification: ManagerNotification | null; openNotification: (notification: ManagerNotification) => void; markAsRead: (id: string, e?: React.MouseEvent) => void; deleteNotification: (id: string, e?: React.MouseEvent) => void; formatTimeAgo: (dateString: string) => string; getColorForType: (type: NotificationType, priority: string) => string; getIconForType: (type: NotificationType) => React.ReactNode; }
export default function ManagerNotificationsInboxList({ filteredNotifications, selectedNotification, openNotification, markAsRead, deleteNotification, formatTimeAgo, getColorForType, getIconForType }: Props) {
  return (
          <div className="overflow-y-auto flex-1 p-2 space-y-1">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => (
                <div 
                  key={notif.id}
                  onClick={() => openNotification(notif)}
                  className={`relative p-4 rounded-xl border cursor-pointer transition-all ${
                    !notif.isRead 
                      ? 'bg-indigo-50/30 border-indigo-100 hover:border-indigo-300 shadow-sm' 
                      : 'bg-transparent border-transparent hover:bg-page/50'
                  } ${selectedNotification?.id === notif.id ? 'ring-2 ring-indigo-500 ring-offset-1' : ''}`}
                >
                  {!notif.isRead && (
                    <div className="absolute top-1/2 -translate-y-1/2 left-2 w-2 h-2 bg-indigo-600 rounded-full"></div>
                  )}
                  
                  <div className={`flex gap-4 ${!notif.isRead ? 'pl-4' : 'pl-2'}`}>
                    <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border ${getColorForType(notif.type, notif.priority)}`}>
                      {getIconForType(notif.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className={`text-sm truncate pr-2 ${!notif.isRead ? 'font-black text-primary' : 'font-bold text-secondary'}`}>
                          {notif.title}
                        </h4>
                        <span className="text-[11px] font-medium text-secondary shrink-0 whitespace-nowrap">
                          {formatTimeAgo(notif.timestamp)}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 line-clamp-1 ${!notif.isRead ? 'font-medium text-primary/80' : 'text-secondary/80'}`}>
                        {notif.description}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!notif.isRead && (
                        <button 
                          onClick={(e) => markAsRead(notif.id, e)}
                          className="p-1.5 text-secondary hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                          title="Mark as Read" aria-label="Mark as Read"
                        >
                          <MailOpen className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        onClick={(e) => deleteNotification(notif.id, e)}
                        className="p-1.5 text-secondary hover:text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete" aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <div className="w-16 h-16 bg-page rounded-full flex items-center justify-center mb-4 border border-border">
                  <Bell className="w-8 h-8 text-secondary/50" />
                </div>
                <h3 className="text-lg font-bold text-primary">All Caught Up!</h3>
                <p className="text-secondary text-sm mt-1">You don&apos;t have any notifications matching the current filters.</p>
              </div>
            )}
          </div>
  );
}
