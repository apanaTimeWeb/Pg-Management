// @ts-nocheck
'use client';
import React from 'react';
import { Users, DoorClosed, ChefHat, CheckCircle2 } from 'lucide-react';
import type { Step, NoticeType, Audience, BroadcastMessage } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/manager_broadcasts_announcements_types/ManagerBroadcastsAnnouncementsTypes';
interface Props { selectedAudience: Audience; setSelectedAudience: (value: Audience) => void; }
export default function ManagerBroadcastsAnnouncementsAudience({ selectedAudience, setSelectedAudience }: Props) {
  return (
            <div className="p-6 flex-1 overflow-y-auto space-y-4 animate-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-primary mb-2">Who should receive this?</h3>
              
              <div 
                onClick={() => setSelectedAudience('All Students')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedAudience === 'All Students' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-border/60 bg-card hover:border-indigo-300'}`}
              >
                <div className={`p-2 rounded-lg ${selectedAudience === 'All Students' ? 'bg-indigo-600 text-white' : 'bg-page text-secondary'}`}>
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">All Students</h4>
                  <p className="text-xs text-secondary mt-0.5">Send to every active student in the PG.</p>
                </div>
                {selectedAudience === 'All Students' && <CheckCircle2 className="w-5 h-5 text-indigo-600 ml-auto" />}
              </div>

              <div 
                onClick={() => setSelectedAudience('Selected Rooms')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedAudience === 'Selected Rooms' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-border/60 bg-card hover:border-indigo-300'}`}
              >
                <div className={`p-2 rounded-lg ${selectedAudience === 'Selected Rooms' ? 'bg-indigo-600 text-white' : 'bg-page text-secondary'}`}>
                  <DoorClosed className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-primary">Selected Rooms / Floors</h4>
                  <p className="text-xs text-secondary mt-0.5">Target specific areas (e.g. for maintenance).</p>
                </div>
                {selectedAudience === 'Selected Rooms' && <CheckCircle2 className="w-5 h-5 text-indigo-600 ml-auto" />}
              </div>

              <div 
                onClick={() => setSelectedAudience('Staff')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedAudience === 'Staff' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-border/60 bg-card hover:border-indigo-300'}`}
              >
                <div className={`p-2 rounded-lg ${selectedAudience === 'Staff' ? 'bg-indigo-600 text-white' : 'bg-page text-secondary'}`}>
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">All Staff (Wardens, Guards, Cleaners)</h4>
                  <p className="text-xs text-secondary mt-0.5">Internal operational notices.</p>
                </div>
                {selectedAudience === 'Staff' && <CheckCircle2 className="w-5 h-5 text-indigo-600 ml-auto" />}
              </div>

              <div 
                onClick={() => setSelectedAudience('Cooks')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedAudience === 'Cooks' ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30' : 'border-border/60 bg-card hover:border-indigo-300'}`}
              >
                <div className={`p-2 rounded-lg ${selectedAudience === 'Cooks' ? 'bg-indigo-600 text-white' : 'bg-page text-secondary'}`}>
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Kitchen Staff / Cooks</h4>
                  <p className="text-xs text-secondary mt-0.5">Menu changes, timings, or kitchen operations.</p>
                </div>
                {selectedAudience === 'Cooks' && <CheckCircle2 className="w-5 h-5 text-indigo-600 ml-auto" />}
              </div>

            </div>
  );
}
