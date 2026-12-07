import { describe, expect, it, vi } from 'vitest';
import { ticketsApi } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/api/superadmin_tickets_helpdesk.api';
import { db } from '@/lib/storage/db';

describe('legacy ticket adapter validation', () => {
  it('rejects unsupported priority and status before persistence', () => {
    const insert = vi.spyOn(db, 'insert');
    const update = vi.spyOn(db, 'update');
    try {
      expect(() => ticketsApi.createTicketOnBehalf({ownerId:'demo',title:'Demo',description:'Demo',priority:'invalid'})).toThrow('Invalid ticket priority.');
      expect(() => ticketsApi.updateTicketStatus('demo','invalid')).toThrow('Invalid ticket status.');
      expect(insert).not.toHaveBeenCalled();
      expect(update).not.toHaveBeenCalled();
    } finally { insert.mockRestore(); update.mockRestore(); }
  });
});
