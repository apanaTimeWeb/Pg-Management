'use client';

import { Megaphone, Plus } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleView } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

export function OwnerNoticesAnnouncementsSampleHeader({ viewState, createNotice, setViewState }: { viewState: OwnerNoticesAnnouncementsSampleView; createNotice: () => void; setViewState: (view: OwnerNoticesAnnouncementsSampleView) => void }) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Megaphone className="w-7 h-7 text-[#F5A623]" />
            Notices & Announcements
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Broadcast important information to students and staff.</p>
        </div>
        
        {viewState === 'list' ? (
          <button 
            onClick={createNotice}
            className="flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors"
          >
            <Plus className="w-5 h-5" /> Create New Notice
          </button>
        ) : (
          <button 
            onClick={() => setViewState('list')}
            className="text-[var(--text-disabled)] hover:bg-[var(--bg-overlay)] px-4 py-2 rounded-xl font-bold text-sm transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
  );
}
