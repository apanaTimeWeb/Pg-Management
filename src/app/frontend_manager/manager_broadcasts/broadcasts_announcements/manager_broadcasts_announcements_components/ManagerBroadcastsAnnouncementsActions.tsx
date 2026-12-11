// @ts-nocheck
'use client';
import React from 'react';
import { ChevronRight, ShieldAlert, Send } from 'lucide-react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { currentStep: Step; title: string; description: string; isPolicy: boolean; handleBack: () => void; handleNext: () => void; handlePublish: () => void; }
export default function ManagerBroadcastsAnnouncementsActions({ currentStep, title, description, isPolicy, handleBack, handleNext, handlePublish }: Props) {
  return (
          <div className="p-4 border-t border-border/50 bg-page/30 flex items-center justify-between shrink-0">
            {currentStep !== 'create' ? (
              <button 
                onClick={handleBack}
                className="px-6 py-2.5 bg-card border border-border/60 text-secondary hover:text-primary rounded-xl text-sm font-bold shadow-sm transition-all"
              >
                Back
              </button>
            ) : <div></div>}
            
            {currentStep !== 'preview' ? (
              <button 
                onClick={handleNext}
                disabled={!title || !description}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={handlePublish}
                className={`px-6 py-2.5 text-white rounded-xl text-sm font-bold shadow-md transition-all flex items-center gap-2 ${isPolicy ? 'bg-purple-600 hover:bg-purple-700' : 'bg-green-600 hover:bg-green-700'}`}
              >
                {isPolicy ? (
                  <><ShieldAlert className="w-4 h-4" /> Request Owner Approval</>
                ) : (
                  <><Send className="w-4 h-4" /> Publish Now</>
                )}
              </button>
            )}
          </div>
  );
}
