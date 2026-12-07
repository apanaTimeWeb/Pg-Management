import { superadminTicketsHelpdeskStoredRowsSchema, superadminTicketsHelpdeskStoredRecordSchema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_stored_record.schemas';
import { db } from '@/lib/storage/db';
import { createId } from '@/lib/utils/id';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { superadminTicketsHelpdeskLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/schemas/superadmin_tickets_helpdesk_legacy_draft.schemas';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  ownerId?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  [key: string]: unknown;
}

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertTicketDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

/** Validate local records before exposing them or selecting a mutation target. */
function readStoredRecord(value: unknown): Ticket {
  const parsed = superadminTicketsHelpdeskStoredRecordSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid local demonstration record.');
  return parsed.data;
}

function readStoredRows(value: unknown) {
  const parsed = superadminTicketsHelpdeskStoredRowsSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid or duplicate local demonstration records.');
  return parsed.data;
}

function readStoredTarget(id: string): Ticket | null {
  // Resolve against the validated collection, never the first duplicate ID.
  const row = readStoredRows(db.getAll<Ticket>(STORAGE_KEYS.TICKETS)).find(record => record.id === id);
  return !row || row.isDeleted ? null : readStoredRecord(row);
}

export const ticketsApi = {
  listTickets() {
    assertTicketDemoStorageAvailable();
    const records = readStoredRows(db.getAll<Ticket>(STORAGE_KEYS.TICKETS));
    let SuperadminTickets = records.filter(ticket => !ticket.isDeleted).map(readStoredRecord);
    if (records.length === 0) {
      // Seed dummy SuperadminTickets
      const dummy: Ticket[] = [
        { id: createId('tkt'), title: 'App not loading on mobile', description: 'Students are complaining app is stuck on white screen.', status: 'Open', priority: 'High', ownerId: 'own_1', createdBy: 'system', updatedBy: 'system', isDeleted: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: createId('tkt'), title: 'Need custom GST format', description: 'Can you change the invoice format for my state?', status: 'Resolved', priority: 'Low', ownerId: 'own_1', createdBy: 'system', updatedBy: 'system', isDeleted: false, createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date().toISOString() }
      ];
      // Validate the entire seed batch before the first write, including generated IDs.
      readStoredRows(dummy).forEach(readStoredRecord);
      dummy.forEach(d => db.insert(STORAGE_KEYS.TICKETS, d));
      SuperadminTickets = dummy;
    }
    return SuperadminTickets.filter(ticket => !ticket.isDeleted).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  
  createTicketOnBehalf(data: { ownerId: string, title: string, description: string, priority: string }) {
    assertTicketDemoStorageAvailable();
    // Direct callers must pass the same source-backed draft validation as the form.
    const parsed = superadminTicketsHelpdeskLegacyDraftSchema.safeParse(data);
    if (!parsed.success) {
      if (parsed.error.issues.every(issue => issue.path[0] === 'priority')) {
        throw new Error('Invalid ticket priority.');
      }
      throw new Error('Owner, title and description are required.');
    }
    const { ownerId, title, description, priority } = parsed.data;
    const ticket: Ticket = {
      id: createId('tkt'),
      ownerId,
      title,
      description,
      priority,
      status: 'Open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'superadmin',
      updatedBy: 'superadmin',
      isDeleted: false
    };
    // Validate the existing collection before appending; this is not cross-tab atomicity.
    const existing = readStoredRows(db.getAll<Ticket>(STORAGE_KEYS.TICKETS));
    existing.filter(row => !row.isDeleted).forEach(readStoredRecord);
    if (existing.some(row => row.id === ticket.id)) throw new Error('Duplicate local demonstration identity.');
    db.insert(STORAGE_KEYS.TICKETS, ticket);
    return ticket;
  },
  
  updateTicketStatus(id: string, status: string) {
    assertTicketDemoStorageAvailable();
    if (status !== 'Open' && status !== 'In Progress' && status !== 'Resolved') throw new Error('Invalid ticket status.');
    if (typeof id !== 'string' || !id.trim()) throw new Error('Invalid local ticket identity.');
    const current = readStoredTarget(id);
    if (!current) throw new Error('Ticket not found.');
    const updated = db.update<Ticket>(STORAGE_KEYS.TICKETS, id, { status });
    if (!updated) throw new Error('Ticket not found.');
  }
};
