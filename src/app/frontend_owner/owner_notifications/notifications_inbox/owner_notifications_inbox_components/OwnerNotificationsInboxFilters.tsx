'use client';

import type { OwnerInboxFiltersProps } from '../owner_notifications_inbox_types/OwnerNotificationsInboxTypes';
import { OwnerNotificationsInboxCategories } from './OwnerNotificationsInboxCategories';

/** Preserve original local all/unread controls, static count of two and category placement. */
export function OwnerNotificationsInboxFilters({ filterUnread, setFilterUnread }: OwnerInboxFiltersProps) {
  return (
          <div className="w-full md:w-64 border-r border-border/50 p-5 shrink-0">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Filters</h3>
            <div className="space-y-1">
              <button data-testid="owner_notifications_inbox-filters-all"
                onClick={() => setFilterUnread(false)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${!filterUnread ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'text-secondary hover:bg-page'}`}
              >
                All Notifications
                {!filterUnread && <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />}
              </button>
              <button data-testid="owner_notifications_inbox-filters-unread"
                onClick={() => setFilterUnread(true)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${filterUnread ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'text-secondary hover:bg-page'}`}
              >
                Unread Only
                <span data-testid="owner_notifications_inbox-filters-unread-count" className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">2</span>
              </button>
            </div>

            <OwnerNotificationsInboxCategories />
          </div>
  );
}
