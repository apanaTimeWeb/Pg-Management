// @ts-nocheck
'use client';
import React from 'react';
import { Megaphone } from 'lucide-react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props {  }
export default function ManagerBroadcastsAnnouncementsHeader({}: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Megaphone className="w-6 h-6"/>
            </div>
            Notices & Broadcasts
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Create and publish operational notices to students and staff.</p>
        </div>
      </div>
  );
}
