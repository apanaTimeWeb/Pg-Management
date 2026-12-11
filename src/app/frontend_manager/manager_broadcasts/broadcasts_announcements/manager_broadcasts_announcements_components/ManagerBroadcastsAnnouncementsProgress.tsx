// @ts-nocheck
'use client';
import React from 'react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { currentStep: Step; }
export default function ManagerBroadcastsAnnouncementsProgress({ currentStep }: Props) {
  return (
          <div className="flex items-center justify-between p-6 border-b border-border/50 bg-page/30 shrink-0">
            <div className={`flex flex-col items-center gap-2 ${currentStep === 'create' || currentStep === 'audience' || currentStep === 'preview' ? 'text-indigo-600' : 'text-secondary'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${currentStep === 'create' ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : 'bg-indigo-100'}`}>1</div>
              <span className="text-xs font-bold">Create</span>
            </div>
            <div className="h-px bg-border/80 flex-1 mx-4"></div>
            <div className={`flex flex-col items-center gap-2 ${currentStep === 'audience' || currentStep === 'preview' ? 'text-indigo-600' : 'text-secondary opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${currentStep === 'audience' ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : currentStep === 'preview' ? 'bg-indigo-100' : 'bg-page border-2 border-border'}`}>2</div>
              <span className="text-xs font-bold">Audience</span>
            </div>
            <div className="h-px bg-border/80 flex-1 mx-4"></div>
            <div className={`flex flex-col items-center gap-2 ${currentStep === 'preview' ? 'text-indigo-600' : 'text-secondary opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${currentStep === 'preview' ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : 'bg-page border-2 border-border'}`}>3</div>
              <span className="text-xs font-bold">Publish</span>
            </div>
          </div>
  );
}
