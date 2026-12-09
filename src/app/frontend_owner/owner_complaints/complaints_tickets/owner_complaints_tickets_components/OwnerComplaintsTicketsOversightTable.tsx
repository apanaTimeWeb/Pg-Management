'use client';

import { Eye } from 'lucide-react';
import { PRIORITY_CONFIG, STATUS_CONFIG, CATEGORY_LABELS } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants';
import type { OwnerComplaintsTicketsOversightRecord, OwnerComplaintsTicketsOversightNextStatus } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

export function OwnerComplaintsTicketsOversightTable({ filtered, getStudentName, setSelectedComplaint, updateStatus }: {
  filtered: OwnerComplaintsTicketsOversightRecord[];
  getStudentName: (studentId: string) => string;
  setSelectedComplaint: (record: OwnerComplaintsTicketsOversightRecord) => void;
  updateStatus: (id: string, status: OwnerComplaintsTicketsOversightNextStatus) => void;
}) {
  return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-page">
                {['Category', 'Title', 'Student', 'Priority', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-16 text-secondary">No complaints found</td></tr>
              ) : filtered.map(c => {
                const pri = PRIORITY_CONFIG[c.priority] || PRIORITY_CONFIG.low;
                const sts = STATUS_CONFIG[c.status] || STATUS_CONFIG.open;
                return (
                  <tr key={c.id} className="border-b border-border hover:bg-page/50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-xs font-medium bg-[rgba(45,125,154,0.1)] text-[#2D7D9A] px-2 py-0.5 rounded-full">
                        {CATEGORY_LABELS[c.category] || c.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <div className="font-medium text-primary truncate">{c.title}</div>
                      <div className="text-xs text-secondary truncate">{c.description?.slice(0, 50)}...</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-primary">{getStudentName(c.studentId)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${pri.color} ${pri.bg} ${pri.border}`}>
                        {pri.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sts.color} ${sts.bg}`}>
                        {sts.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-secondary text-xs">
                      {new Date(c.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setSelectedComplaint(c)}
                          className="p-1.5 bg-[rgba(45,125,154,0.1)] text-[#2D7D9A] rounded-md hover:bg-[rgba(45,125,154,0.2)] transition-colors" title="View">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {c.status !== 'resolved' && (
                          <button onClick={() => updateStatus(c.id, c.status === 'open' ? 'in_progress' : 'resolved')}
                            className="p-1.5 bg-success-bg text-success rounded-md hover:opacity-80 transition-colors text-xs font-medium px-2">
                            {c.status === 'open' ? 'Start' : 'Resolve'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
  );
}
