import { describe, expect, it, vi } from 'vitest';
import { ticketsApi } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/api/superadmin_tickets_helpdesk.api';
import { db } from '@/lib/storage/db';
import * as identity from '@/lib/utils/id';

describe('legacy ticket adapter validation', () => {
  it('excludes deleted tickets from local lists and refuses status writes to deleted or missing records', () => {
    const active = {id:'active', createdAt:'2026-01-01', updatedAt:'2026-01-01', isDeleted:false,createdBy:'system',updatedBy:'system',title:'Demo',description:'Description',status:'Open',priority:'Low'};
    const deleted = {...active, id:'deleted', isDeleted:true};
    const list = vi.spyOn(db, 'getAll').mockReturnValue([active, deleted]);
    const update = vi.spyOn(db, 'update');
    try {
      expect(ticketsApi.listTickets().map(ticket => ticket.id)).toEqual(['active']);
      expect(() => ticketsApi.updateTicketStatus('deleted','Resolved')).toThrow('Ticket not found.');
      list.mockReturnValue([]);
      expect(() => ticketsApi.updateTicketStatus('missing','Resolved')).toThrow('Ticket not found.');
      expect(update).not.toHaveBeenCalled();
    } finally { list.mockRestore(); update.mockRestore(); }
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
    const read = vi.spyOn(db, 'getAll').mockReturnValue([]);
    const insert = vi.spyOn(db, 'insert').mockImplementation((_key, item) => item);
    try {
      for (const invalid of [null, {}, {ownerId:42,title:'Demo',description:'Demo',priority:'Low'}, {ownerId:'demo',title:'  ',description:'Demo',priority:'Low'}]) {
        expect(() => Reflect.apply(ticketsApi.createTicketOnBehalf, ticketsApi, [invalid])).toThrow('Owner, title and description are required.');
      }
      expect(insert).not.toHaveBeenCalled();
      const record = ticketsApi.createTicketOnBehalf({ownerId:' demo ',title:' Demo ',description:' Description ',priority:'Low'});
      expect(record).toMatchObject({ownerId:'demo',title:'Demo',description:'Description',priority:'Low',status:'Open',isDeleted:false});
      expect(insert).toHaveBeenCalledTimes(1);
    } finally { read.mockRestore(); insert.mockRestore(); }
  });
});


it('blocks all legacy business storage operations in production before storage access', () => {
  vi.stubEnv('NODE_ENV', 'production');
  const read = vi.spyOn(db, 'getAll');
  const write = vi.spyOn(Storage.prototype, 'setItem');
  const storageRead = vi.spyOn(Storage.prototype, 'getItem');
  try {
    expect(() => ticketsApi.listTickets()).toThrow('Local demonstration storage is unavailable.');
    expect(() => ticketsApi.createTicketOnBehalf({ownerId:'demo',title:'Demo',description:'Demo',priority:'Low'})).toThrow('Local demonstration storage is unavailable.');
    expect(() => ticketsApi.updateTicketStatus('demo','Resolved')).toThrow('Local demonstration storage is unavailable.');
    expect(read).not.toHaveBeenCalled();
    expect(storageRead).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});


it('rejects malformed or duplicate local records rather than displaying or seeding over them', () => {
  const valid = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',createdBy:'system',updatedBy:'system',isDeleted:false,title:'Demo',description:'Description',status:'Open',priority:'Low'};
  const list = vi.spyOn(db,'getAll').mockReturnValue([valid,{...valid}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => ticketsApi.listTickets()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,createdAt:'invalid-date'}]);
    expect(() => ticketsApi.listTickets()).toThrow('Invalid or duplicate local demonstration records.');
    list.mockReturnValue([{...valid,status:'unknown'}]);
    expect(() => ticketsApi.listTickets()).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { list.mockRestore(); insert.mockRestore(); }
});

it('refuses ambiguous duplicate target identities before a local mutation', () => {
  const row = {id:'demo',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const update = vi.spyOn(db,'update');
  try { expect(() => ticketsApi.updateTicketStatus('demo','Resolved')).toThrow('Invalid or duplicate local demonstration records.'); expect(update).not.toHaveBeenCalled(); }
  finally { read.mockRestore(); update.mockRestore(); }
});

it('refuses to append to duplicate or malformed active collections', () => {
  const draft = {ownerId:'demo',title:'Demo',description:'Description',priority:'Low'};
  const row = {id:'existing',createdAt:'2026-01-01',updatedAt:'2026-01-01',isDeleted:false};
  const read = vi.spyOn(db,'getAll').mockReturnValue([row,{...row}]);
  const insert = vi.spyOn(db,'insert');
  try {
    expect(() => ticketsApi.createTicketOnBehalf(draft)).toThrow('Invalid or duplicate local demonstration records.');
    read.mockReturnValue([row]);
    expect(() => ticketsApi.createTicketOnBehalf(draft)).toThrow('Invalid local demonstration record.');
    expect(insert).not.toHaveBeenCalled();
  } finally { read.mockRestore(); insert.mockRestore(); }
});

it('does not insert any initial ticket if generated seed IDs collide', () => {
  const read = vi.spyOn(db,'getAll').mockReturnValue([]);
  const insert = vi.spyOn(db,'insert');
  const createId = vi.spyOn(identity,'createId').mockReturnValue('duplicate');
  try {
    expect(() => ticketsApi.listTickets()).toThrow('Invalid or duplicate local demonstration records.');
    expect(insert).not.toHaveBeenCalled();
  } finally { read.mockRestore(); insert.mockRestore(); createId.mockRestore(); }
});
