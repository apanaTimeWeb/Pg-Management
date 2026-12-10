'use client';

import { useState } from 'react';
import type { OwnerComplaintsTicketsLogRecord } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

/** Caller controls refresh timing; the original mixed view loads this dataset last. */
export function useOwnerComplaintsTicketsLog(selectedPropertyId: string) {
  const [complaints, setComplaints] = useState<OwnerComplaintsTicketsLogRecord[]>([]);

  const loadComplaints = () => {
    const propFilter = (arr: OwnerComplaintsTicketsLogRecord[]) => selectedPropertyId === 'all' ? arr : arr.filter(x => x.propertyId === selectedPropertyId);
    setComplaints(propFilter(JSON.parse(localStorage.getItem('spg_complaints') || '[]')).filter(c => !c.isDeleted));
  };

  return { complaints, loadComplaints, totalComplaints: complaints.length };
}
