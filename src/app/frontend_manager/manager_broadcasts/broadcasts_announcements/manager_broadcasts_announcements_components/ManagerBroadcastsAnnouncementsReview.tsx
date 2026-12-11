// @ts-nocheck
'use client';
import React from 'react';
import { Eye, ShieldAlert } from 'lucide-react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { selectedAudience: Audience; isPolicy: boolean; }
export default function ManagerBroadcastsAnnouncementsReview({ selectedAudience, isPolicy }: Props) {
  return (
            <div className="p-6 flex-1 overflow-y-auto space-y-6 animate-in slide-in-from-right-4 duration-300">
              
              <div className="text-center p-6 bg-page/50 rounded-2xl border border-border/50">
                <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
                  <Eye className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-lg font-black text-primary">Review & Publish</h3>
                <p className="text-sm text-secondary mt-1 max-w-sm mx-auto">Please check the live preview on the right before sending out this notification.</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-sm font-bold text-secondary">Target Audience:</span>
                  <span className="text-sm font-black text-primary bg-page px-3 py-1 rounded-lg border border-border">{selectedAudience}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/50">
                  <span className="text-sm font-bold text-secondary">Notification Channels:</span>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">In-App</span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-green-100 text-green-700 px-2 py-0.5 rounded">Push</span>
                  </div>
                </div>
              </div>

              {isPolicy && (
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-purple-900 text-sm">Owner Approval Required</h4>
                    <p className="text-xs text-purple-700 mt-1">Because this is marked as a Critical Policy change, it will not be sent immediately. It will be forwarded to the Owner for approval.</p>
                  </div>
                </div>
              )}
            </div>
  );
}
