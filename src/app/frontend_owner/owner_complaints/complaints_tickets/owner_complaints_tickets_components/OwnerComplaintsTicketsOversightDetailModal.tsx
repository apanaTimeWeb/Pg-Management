'use client';

import { PRIORITY_CONFIG, STATUS_CONFIG, CATEGORY_LABELS } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_constants/OwnerComplaintsTicketsOversightConstants';
import type { OwnerComplaintsTicketsOversightRecord, OwnerComplaintsTicketsOversightNextStatus } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

export function OwnerComplaintsTicketsOversightDetailModal({ selectedComplaint, getStudentName, onClose, updateStatus }: {
  selectedComplaint: OwnerComplaintsTicketsOversightRecord;
  getStudentName: (studentId: string) => string;
  onClose: () => void;
  updateStatus: (id: string, status: OwnerComplaintsTicketsOversightNextStatus) => void;
}) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
          <div className="bg-card border border-border rounded-2xl p-6 max-w-lg w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-primary">{selectedComplaint.title}</h3>
                <p className="text-xs text-secondary mt-1">Filed by {getStudentName(selectedComplaint.studentId)} · {new Date(selectedComplaint.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
              <button onClick={onClose} className="text-secondary hover:text-primary p-1 rounded-md transition-colors text-xl leading-none">&times;</button>
            </div>
            <div className="space-y-3 mb-5">
              <div className="flex gap-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PRIORITY_CONFIG[selectedComplaint.priority]?.color} ${PRIORITY_CONFIG[selectedComplaint.priority]?.bg} ${PRIORITY_CONFIG[selectedComplaint.priority]?.border}`}>
                  {selectedComplaint.priority?.toUpperCase()} Priority
                </span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_CONFIG[selectedComplaint.status]?.color} ${STATUS_CONFIG[selectedComplaint.status]?.bg}`}>
                  {STATUS_CONFIG[selectedComplaint.status]?.label}
                </span>
              </div>
              <div className="bg-page border border-border rounded-lg p-4">
                <p className="text-sm text-primary leading-relaxed">{selectedComplaint.description}</p>
              </div>
              <div className="text-xs text-secondary">Category: <span className="text-primary font-medium">{CATEGORY_LABELS[selectedComplaint.category] || selectedComplaint.category}</span></div>
            </div>
            <div className="flex gap-2">
              {selectedComplaint.status === 'open' && (
                <button onClick={() => updateStatus(selectedComplaint.id, 'in_progress')}
                  className="flex-1 bg-warning-bg text-warning border border-warning rounded-md py-2 text-sm font-medium hover:opacity-80 transition-opacity">
                  Mark In Progress
                </button>
              )}
              {selectedComplaint.status !== 'resolved' && (
                <button onClick={() => updateStatus(selectedComplaint.id, 'resolved')}
                  className="flex-1 bg-success text-white rounded-md py-2 text-sm font-medium hover:opacity-90 transition-opacity">
                  Mark Resolved
                </button>
              )}
              {selectedComplaint.status === 'resolved' && (
                <div className="flex-1 text-center text-success font-medium text-sm py-2">✅ Already Resolved</div>
              )}
            </div>
          </div>
        </div>
  );
}
