'use client';

import { Search, Users, Eye } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleRecord } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

/** Original sample list presentation. */
export function OwnerNoticesAnnouncementsSampleList({ filteredNotices, searchTerm, setSearchTerm }: { filteredNotices: OwnerNoticesAnnouncementsSampleRecord[]; searchTerm: string; setSearchTerm: (value: string) => void }) {
  return (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search announcements..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-xl focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] outline-none text-sm" 
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredNotices.map((notice) => (
                <div key={notice.id} className="bg-card rounded-2xl p-5 border border-border/50 shadow-sm hover:shadow-md transition-shadow relative">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl ${notice.bg} ${notice.color}`}>
                        <notice.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-primary text-sm md:text-base">{notice.title}</h3>
                        <span className="text-xs font-semibold text-[var(--text-disabled)]">{notice.date}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-[var(--bg-overlay)] text-secondary rounded-lg text-[10px] font-bold uppercase tracking-wider">
                      {notice.type}
                    </span>
                  </div>
                  
                  <p className="text-sm text-secondary mb-4 line-clamp-2">"{notice.content}"</p>
                  
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-disabled)]">
                      <Users className="w-3.5 h-3.5" /> Sent to: <span className="text-primary">{notice.audience}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100 tooltip-trigger" title="Read Status">
                      <Eye className="w-3.5 h-3.5" /> {notice.readStatus} Read
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
  );
}
