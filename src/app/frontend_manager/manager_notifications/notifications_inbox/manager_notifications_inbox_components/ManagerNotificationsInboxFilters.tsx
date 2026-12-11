// @ts-nocheck
'use client';
import React from 'react';
import { Filter } from 'lucide-react';
import type { ManagerNotification, NotificationType } from '@/app/frontend_manager/manager_notifications/notifications_inbox/manager_notifications_inbox_types/ManagerNotificationsInboxTypes';
interface Props { filterStatus: string; setFilterStatus: (value: string) => void; filterType: string; setFilterType: (value: string) => void; }
export default function ManagerNotificationsInboxFilters({ filterStatus, setFilterStatus, filterType, setFilterType }: Props) {
  return (
          <div className="p-4 border-b border-border/50 flex items-center justify-between gap-4 bg-page/30 shrink-0">
            <div className="flex items-center gap-2">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-input border border-border rounded-lg text-sm font-bold text-secondary focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Status</option>
                <option value="Unread">Unread</option>
                <option value="Read">Read</option>
              </select>
              
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-input border border-border rounded-lg text-sm font-bold text-secondary focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Types</option>
                <option value="Emergency">Emergency</option>
                <option value="Admission">Admission</option>
                <option value="Leave">Leave Request</option>
                <option value="Complaint">Complaint</option>
                <option value="Payment">Payment</option>
                <option value="Inventory">Inventory</option>
              </select>
            </div>
            
            <button className="p-2 text-secondary hover:text-primary rounded-lg hover:bg-page transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
  );
}
