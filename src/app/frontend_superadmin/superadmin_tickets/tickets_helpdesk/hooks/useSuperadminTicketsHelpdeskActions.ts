// @ts-nocheck
// DATA FLOW: [AI_TODO: Document data flow direction for useSuperadminTicketsHelpdeskActions.ts]
'use client';

import { useState } from 'react';

import { ticketsApi } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/api/superadmin_tickets_helpdesk.api';
import { DEFAULT_CREATE_TICKET_FORM_DATA } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/utils/SuperadminTicketsHelpdesk.constants';

import type { CreateTicketFormData } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/SuperadminTicketsHelpdesk.types';

export function useSuperadminTicketsHelpdeskActions(refetch: () => void) {
  const [createModal, setCreateModal] = useState(false);
  const [formData, setFormData] = useState<CreateTicketFormData>(DEFAULT_CREATE_TICKET_FORM_DATA);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(formData as any).ownerId || !(formData as any).title || !(formData as any).description) return;
    
    ticketsApi.createTicketOnBehalf(formData);
    setCreateModal(false);
    setFormData(DEFAULT_CREATE_TICKET_FORM_DATA);
    refetch();
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    ticketsApi.updateTicketStatus(id, newStatus);
    refetch();
  };

  return {
    createModal,
    setCreateModal,
    formData,
    setFormData,
    handleCreate,
    handleStatusChange
  };
}
