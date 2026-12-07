// DATA FLOW: Local draft → source validation → legacy adapter → refresh on success.
'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { superadminTicketsHelpdeskLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_legacy_draft.schemas';

import { ticketsApi } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/api/superadmin_tickets_helpdesk.api';
import { DEFAULT_CREATE_TICKET_FORM_DATA } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/constants/superadmin_tickets_helpdesk.constants';

import type { CreateTicketFormData } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';

export function useSuperadminTicketsHelpdeskActions(refetch: () => void) {
  const [createModal, setCreateModal] = useState(false);
  const [formData, setFormData] = useState<CreateTicketFormData>(DEFAULT_CREATE_TICKET_FORM_DATA);

  const handleCreate = (input: CreateTicketFormData | React.FormEvent) => {
    const legacyEvent = 'preventDefault' in input;
    if (legacyEvent) input.preventDefault();
    const parsed = superadminTicketsHelpdeskLegacyDraftSchema.safeParse(legacyEvent ? formData : input);
    if (!parsed.success) { toast.error('Select an owner and enter a title, description and valid priority.', { id: 'superadmin-tickets_helpdesk-invalid-draft' }); return; }
    try {
      ticketsApi.createTicketOnBehalf(parsed.data);
      setCreateModal(false);
      setFormData(DEFAULT_CREATE_TICKET_FORM_DATA);
      refetch();
      toast.success('Local demonstration ticket created.', { id: 'superadmin-tickets_helpdesk-created' });
    } catch { toast.error('Local demonstration ticket could not be created.', { id: 'superadmin-tickets_helpdesk-create-failed' }); }
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    try { ticketsApi.updateTicketStatus(id, newStatus); refetch(); }
    catch { toast.error('Local demonstration ticket status could not be updated.', { id: 'superadmin-tickets_helpdesk-status-failed' }); }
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
