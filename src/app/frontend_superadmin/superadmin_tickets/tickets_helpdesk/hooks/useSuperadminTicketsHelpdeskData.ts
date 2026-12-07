// DATA FLOW: Mock data → useState → filter/paginate → UI
'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { MOCK_TICKETS } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/mocks/superadmin_tickets_helpdesk_mock_tickets';
import { MOCK_OWNERS } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/mocks/superadmin_tickets_helpdesk_mock_owners';
import { SUPER_ADMIN_TICKETS_ITEMS_PER_PAGE } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/constants/superadmin_tickets_helpdesk.constants';
import type { SuperadminTicketsHelpdeskTicket, TicketOwnerContext } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';

export function useSuperadminTicketsHelpdeskData() {
  const [tickets] = useState<SuperadminTicketsHelpdeskTicket[]>(MOCK_TICKETS);
  const [owners] = useState<TicketOwnerContext[]>(
    MOCK_OWNERS.map(o => ({ id: o.id, name: o.name, businessName: o.businessName }))
  );
  const [loading] = useState(false);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const filtered = tickets.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / SUPER_ADMIN_TICKETS_ITEMS_PER_PAGE));
  const visiblePage = Math.max(1, Math.min(currentPage, totalPages));
  const paginatedData = filtered.slice(
    (visiblePage - 1) * SUPER_ADMIN_TICKETS_ITEMS_PER_PAGE,
    visiblePage * SUPER_ADMIN_TICKETS_ITEMS_PER_PAGE
  );

  const handleStatusChange = (id: string, newStatus: string) => {
    void id; void newStatus;
    toast.error('Ticket status is read-only in this fixture view. No changes were made.', { id: 'superadmin-tickets_helpdesk-status-read-only' });
  };

  return {
    tickets: paginatedData,
    owners,
    loading,
    search,
    setSearch,
    currentPage: visiblePage,
    totalPages,
    setCurrentPage,
    handleStatusChange,
    refetch: () => {},
  };
}
