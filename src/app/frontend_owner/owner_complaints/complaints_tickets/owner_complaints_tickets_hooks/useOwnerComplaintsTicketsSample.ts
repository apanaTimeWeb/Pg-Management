'use client';

import { useState } from 'react';
import { createOwnerComplaintsTicketsSamples } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_mocks/fixtures/OwnerComplaintsTicketsSamples';
import type { OwnerComplaintsTicketsView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_types/OwnerComplaintsTicketsTypes';

/** Preserves original sample-only search, modal and predefined insertion behavior. */
export function useOwnerComplaintsTicketsSample(view: OwnerComplaintsTicketsView) {
  const [tickets, setTickets] = useState(createOwnerComplaintsTicketsSamples);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const filteredTickets = tickets.filter(tkt => {
    if (searchTerm && !tkt.title.toLowerCase().includes(searchTerm.toLowerCase()) && !tkt.id.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });
  const openModal = () => { if (view === 'complaints') setIsModalOpen(true); };
  const closeModal = () => setIsModalOpen(false);
  const submit = () => {
    if (view !== 'complaints') return;
    setTickets([{
      id: `TKT-${900 + tickets.length + 1}`, title: 'New Complaint', category: 'Other', room: '101', reportedBy: 'Admin', date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), status: 'Pending', priority: 'Medium'
    }, ...tickets]);
    setIsModalOpen(false);
  };
  return { filteredTickets, searchTerm, setSearchTerm, isModalOpen, openModal, closeModal, submit };
}
