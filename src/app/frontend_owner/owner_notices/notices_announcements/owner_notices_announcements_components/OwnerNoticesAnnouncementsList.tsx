'use client';

import { Megaphone, RefreshCw, Edit3, Trash2 } from 'lucide-react';
import type { OwnerNoticesAnnouncementsRecord } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';
import { PRIORITY_CONFIG } from '../owner_notices_announcements_constants/OwnerNoticesAnnouncementsConstants';

/** Original stored notices list presentation. */
export function OwnerNoticesAnnouncementsList({ notices, loadNotices, startEdit, deleteNotice }: { notices: OwnerNoticesAnnouncementsRecord[]; loadNotices: () => void; startEdit: (notice: OwnerNoticesAnnouncementsRecord) => void; deleteNotice: (id: string) => void }) {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="text-base font-semibold text-primary">Published Notices ({notices.length})</h2>
          <button onClick={loadNotices} className="text-secondary hover:text-primary transition-colors"><RefreshCw className="w-4 h-4" /></button>
        </div>
        {notices.length === 0 ? (
          <div className="text-center py-16 text-secondary">
            <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No notices yet</p>
            <p className="text-sm mt-1">Create your first notice above</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notices.map(notice => {
              const pri = PRIORITY_CONFIG[notice.priority ?? ''] || PRIORITY_CONFIG.low;
              const PriIcon = pri.icon;
              return (
                <div key={notice.id} className="p-5 hover:bg-page/40 transition-colors group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${pri.bg}`}>
                        <PriIcon className={`w-4 h-4 ${pri.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-semibold text-primary text-sm">{notice.title}</h3>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${pri.color} ${pri.bg}`}>{pri.label}</span>
                          {notice.category && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[rgba(45,125,154,0.1)] text-[#2D7D9A] capitalize">{notice.category}</span>
                          )}
                        </div>
                        <p className="text-sm text-secondary leading-relaxed line-clamp-2">{notice.content}</p>
                        <p className="text-xs text-secondary/60 mt-2">{new Date(notice.createdAt).toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(notice)} className="p-1.5 text-secondary hover:text-primary hover:bg-page rounded-md transition-colors" title="Edit">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => deleteNotice(notice.id)} className="p-1.5 text-secondary hover:text-danger hover:bg-danger-bg rounded-md transition-colors" title="Delete">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
  );
}
