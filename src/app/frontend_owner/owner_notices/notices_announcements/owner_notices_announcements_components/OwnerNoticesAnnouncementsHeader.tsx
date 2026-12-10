'use client';

import { Megaphone, Plus } from 'lucide-react';

/** Original stored notices header presentation. */
export function OwnerNoticesAnnouncementsHeader({ showForm, toggleForm }: { showForm: boolean; toggleForm: () => void }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-primary flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#2D7D9A]" /> Communication & Notices
          </h1>
          <p className="text-sm text-secondary mt-1">Create notices, broadcast messages to all tenants.</p>
        </div>
        <button onClick={toggleForm}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#2D7D9A] text-white rounded-lg text-sm font-semibold hover:bg-[#1a6680] transition-colors shadow-md">
          <Plus className="w-4 h-4" /> {showForm ? 'Cancel' : 'Create Notice'}
        </button>
      </div>
  );
}
