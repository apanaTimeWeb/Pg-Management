import { describe, expect, it, vi } from 'vitest';
import { ticketsApi } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/api/superadmin_tickets_helpdesk.api';
import { db } from '@/lib/storage/db';

describe('legacy ticket adapter validation', () => {
  it('excludes deleted tickets from local lists and refuses status writes to deleted or missing records', () => {
    const active = {id:'active', createdAt:'2026-01-01', updatedAt:'2026-01-01', isDeleted:false};
    const deleted = {...active, id:'deleted', isDeleted:true};
    const list = vi.spyOn(db, 'getAll').mockReturnValue([active, deleted]);
    const read = vi.spyOn(db, 'getById').mockReturnValue(deleted);
    const update = vi.spyOn(db, 'update');
    try {
      expect(ticketsApi.listTickets().map(ticket => ticket.id)).toEqual(['active']);
      expect(() => ticketsApi.updateTicketStatus('deleted','Resolved')).toThrow('Ticket not found.');
      read.mockReturnValue(null);
      expect(() => ticketsApi.updateTicketStatus('missing','Resolved')).toThrow('Ticket not found.');
      expect(update).not.toHaveBeenCalled();
    } finally { list.mockRestore(); read.mockRestore(); update.mockRestore(); }
  });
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
  it('rejects malformed direct-call drafts before persistence and normalizes valid form input', () => {
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      for (const invalid of [null, {}, {ownerId:42,title:'Demo',description:'Demo',priority:'Low'}, {ownerId:'demo',title:'  ',description:'Demo',priority:'Low'}]) {
        expect(() => Reflect.apply(ticketsApi.createTicketOnBehalf, ticketsApi, [invalid])).toThrow('Owner, title and description are required.');
      }
      expect(insert).not.toHaveBeenCalled();
      const record = ticketsApi.createTicketOnBehalf({ownerId:' demo ',title:' Demo ',description:' Description ',priority:'Low'});
      expect(record).toMatchObject({ownerId:'demo',title:'Demo',description:'Description',priority:'Low',status:'Open',isDeleted:false});
      expect(insert).toHaveBeenCalledTimes(1);
    } finally { insert.mockRestore(); }
  });
});
