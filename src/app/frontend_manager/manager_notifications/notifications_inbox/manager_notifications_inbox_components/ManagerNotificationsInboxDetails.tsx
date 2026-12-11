// @ts-nocheck
'use client';
import React from 'react';
import { X, MailOpen } from 'lucide-react';
import type { ManagerNotification, NotificationType } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_types/ManagerNotificationsInboxTypes';
interface Props { selectedNotification: ManagerNotification | null; setSelectedNotification: (value: ManagerNotification | null) => void; deleteNotification: (id: string, e?: React.MouseEvent) => void; getColorForType: (type: NotificationType, priority: string) => string; getIconForType: (type: NotificationType) => React.ReactNode; }
export default function ManagerNotificationsInboxDetails({ selectedNotification, setSelectedNotification, deleteNotification, getColorForType, getIconForType }: Props) {
  return (
        <div className="lg:col-span-1">
          {selectedNotification ? (
            <div className="bg-card border border-border/60 rounded-2xl shadow-sm h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="p-4 border-b border-border/50 flex items-center justify-between bg-page/30">
                <h3 className="font-bold text-primary">Details</h3>
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="p-1.5 text-secondary hover:text-primary rounded-lg hover:bg-page transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 flex-1 overflow-y-auto">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border mb-6 ${getColorForType(selectedNotification.type, selectedNotification.priority)}`}>
                  {getIconForType(selectedNotification.type)}
                </div>
                
                <h2 className="text-xl font-black text-primary mb-2">
                  {selectedNotification.title}
                </h2>
                
                <div className="flex items-center gap-3 text-sm font-medium text-secondary mb-6 border-b border-border/50 pb-6">
                  <span>{new Date(selectedNotification.timestamp).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short'})}</span>
                  <span>•</span>
                  <span className="capitalize">{selectedNotification.type}</span>
                </div>
                
                <div className="prose prose-sm max-w-none text-primary">
                  <p className="text-base leading-relaxed">{selectedNotification.description}</p>
                </div>

                <div className="mt-8 space-y-3">
                  <h4 className="text-xs font-bold text-secondary uppercase tracking-wider">Quick Actions</h4>
                  <div className="flex flex-col gap-2">
                    <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-all">
                      Take Action
                    </button>
                    <button 
                      onClick={(e) => deleteNotification(selectedNotification.id, e)}
                      className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-sm font-bold transition-all"
                    >
                      Delete Notification
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border/60 rounded-2xl shadow-sm h-full flex flex-col items-center justify-center p-8 text-center border-dashed">
              <div className="w-16 h-16 bg-page rounded-full flex items-center justify-center mb-4">
                <MailOpen className="w-8 h-8 text-secondary/40" />
              </div>
              <h3 className="text-lg font-bold text-secondary">Select a Notification</h3>
              <p className="text-secondary/70 text-sm mt-1">Click on any notification from the list to view its complete details here.</p>
            </div>
          )}
        </div>
  );
}
