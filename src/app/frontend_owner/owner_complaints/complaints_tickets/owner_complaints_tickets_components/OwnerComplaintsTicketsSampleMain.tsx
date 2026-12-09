'use client';

import { Plus, Wrench } from 'lucide-react';
import type { OwnerComplaintsTicketsView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';
import { useOwnerComplaintsTicketsSample } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_hooks/useOwnerComplaintsTicketsSample';
import { OwnerComplaintsTicketsSampleTable } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsSampleTable';
import { OwnerComplaintsTicketsSampleModal } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsSampleModal';

const VIEW_LABELS = { complaints: 'Complaints', assignments: 'Assignments', history: 'History' } as const;

export function OwnerComplaintsTicketsSampleMain({ view }: { view: OwnerComplaintsTicketsView }) {
  const { filteredTickets, searchTerm, setSearchTerm, isModalOpen, openModal, closeModal, submit } = useOwnerComplaintsTicketsSample(view);
  const viewLabel = VIEW_LABELS[view];
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2"><Wrench className="w-6 h-6 text-red-500"/> Complaints: {viewLabel}</h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Manage maintenance tasks and student complaints.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={view === 'complaints' ? openModal : undefined} className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors">
            <Plus className="w-4 h-4" /> Raise Ticket
          </button>
        </div>
      </div>
      {isModalOpen && <OwnerComplaintsTicketsSampleModal onClose={closeModal} onSubmit={submit} />}
      <OwnerComplaintsTicketsSampleTable filteredTickets={filteredTickets} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    </div>
  );
}
