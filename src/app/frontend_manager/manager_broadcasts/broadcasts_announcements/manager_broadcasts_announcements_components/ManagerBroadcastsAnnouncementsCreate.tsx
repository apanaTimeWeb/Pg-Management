// @ts-nocheck
'use client';
import React from 'react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { noticeType: NoticeType; setNoticeType: (value: NoticeType) => void; title: string; setTitle: (value: string) => void; description: string; setDescription: (value: string) => void; }
export default function ManagerBroadcastsAnnouncementsCreate({ noticeType, setNoticeType, title, setTitle, description, setDescription }: Props) {
  return (
            <div className="p-6 flex-1 overflow-y-auto space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary">Notice Type</label>
                <select 
                  value={noticeType}
                  onChange={(e) => setNoticeType(e.target.value as NoticeType)}
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="General">General Notice</option>
                  <option value="Water Shutdown">Water Shutdown</option>
                  <option value="Electricity Maintenance">Electricity Maintenance</option>
                  <option value="Cleaning Schedule">Cleaning Schedule</option>
                  <option value="Mess Timing">Mess Timing Update</option>
                  <option value="Room Inspection">Room Inspection</option>
                  <option value="Emergency">🚨 Emergency Alert</option>
                  <option value="Critical Policy">⚠️ Critical Policy Change</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary">Notice Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Scheduled Water Shutdown on Sunday"
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary">Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide full details of the notice here..."
                  rows={6}
                  className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm font-medium text-primary focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                />
              </div>
            </div>
  );
}
