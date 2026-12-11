// @ts-nocheck
'use client';
import React from 'react';
import { Megaphone, Eye, CalendarClock, FileText } from 'lucide-react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { title: string; description: string; noticeType: NoticeType; isPolicy: boolean; broadcasts: BroadcastMessage[]; getNoticeBgColor: () => string; getIconForType: (type: NoticeType) => React.ReactNode; }
export default function ManagerBroadcastsAnnouncementsPreview({ title, description, noticeType, isPolicy, broadcasts, getNoticeBgColor, getIconForType }: Props) {
  return (
        <div className="bg-page border border-border/60 rounded-2xl shadow-sm flex flex-col p-6 h-full relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Megaphone className="w-48 h-48" />
          </div>

          <h3 className="text-sm font-black text-secondary uppercase tracking-wider mb-6 relative z-10 flex items-center gap-2">
            <Eye className="w-4 h-4" /> Live Preview (Student App)
          </h3>

          <div className="flex-1 flex items-center justify-center relative z-10">
            {/* Mobile Phone Mockup Container */}
            <div className="w-[320px] h-[550px] bg-card text-primary rounded-[2.5rem] border-[8px] border-gray-900 shadow-2xl relative overflow-hidden flex flex-col">
              
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-xl w-32 mx-auto z-20"></div>
              
              {/* Phone Header */}
              <div className="bg-indigo-600 pt-10 pb-4 px-4 text-white shrink-0">
                <h4 className="font-bold">Notices</h4>
              </div>
              
              {/* Phone Content */}
              <div className="flex-1 bg-page/50 p-4">
                
                {title || description ? (
                  <div className={`p-4 rounded-xl border shadow-sm ${getNoticeBgColor()}`}>
                    <div className="flex items-center gap-2 mb-3">
                      {getIconForType(noticeType)}
                      <span className={`text-xs font-black uppercase tracking-wider ${noticeType === 'Emergency' ? 'text-red-600' : isPolicy ? 'text-purple-600' : 'text-secondary'}`}>
                        {noticeType}
                      </span>
                    </div>
                    <h3 className="font-bold text-primary mb-2 leading-tight text-lg">
                      {title || 'Notice Title Goes Here'}
                    </h3>
                    <p className="text-sm text-secondary whitespace-pre-wrap leading-relaxed">
                      {description || 'Full description of the notice will appear here for the students to read.'}
                    </p>
                    
                    <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2 text-[10px] font-bold text-secondary">
                      <CalendarClock className="w-3 h-3" />
                      <span>{new Date().toLocaleDateString()} • Sent by Manager</span>
                    </div>
                  </div>
                ) : broadcasts.length > 0 ? (
                  <div className="h-full flex flex-col gap-3 overflow-y-auto hide-scrollbar">
                    {broadcasts.map(b => (
                      <div key={b.id} className={`p-4 rounded-xl border shadow-sm ${b.type === 'alert' ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900/50' : 'bg-card border-border'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-secondary">{b.type}</span>
                          <span className="text-[10px] text-secondary">{b.date}</span>
                        </div>
                        <h3 className="font-bold text-primary text-sm">{b.title}</h3>
                        <p className="text-xs text-secondary mt-1 line-clamp-2">{b.message}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-4">
                    <FileText className="w-12 h-12 text-gray-200 mb-2" />
                    <p className="text-sm text-gray-400 font-medium">Start typing to see the preview here</p>
                  </div>
                )}
                
              </div>
            </div>
          </div>

        </div>
  );
}
