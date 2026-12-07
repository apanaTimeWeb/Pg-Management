// Existing capability-owned demonstration records, not a backend DTO.
import type { SuperadminTicketsHelpdeskTicket } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/types/superadmin_tickets_helpdesk.types';

export const MOCK_TICKETS: SuperadminTicketsHelpdeskTicket[] = [
  {
    id: 't1',
    title: 'Payment Gateway Issue',
    description: 'Students cannot pay rent via UPI. Error: "Payment declined" even for valid UPI IDs.',
    status: 'Open',
    priority: 'High',
    ownerId: '1',
    createdAt: '2024-03-15T09:00:00Z',
    updatedAt: '2024-03-15T09:00:00Z',
    createdBy: '1',
    updatedBy: '1',
    isDeleted: false,
  },
  {
    id: 't2',
    title: 'How to add a 6th property?',
    description: 'The system shows an error when I try to add a new property. I am on the Premium plan which allows 5.',
    status: 'In Progress',
    priority: 'Medium',
    ownerId: '1',
    createdAt: '2024-03-14T10:00:00Z',
    updatedAt: '2024-03-15T08:00:00Z',
    createdBy: '1',
    updatedBy: 'admin',
    isDeleted: false,
  },
  {
    id: 't3',
    title: 'App crashing on iOS',
    description: 'The manager companion app crashes on iOS 17 immediately after login.',
    status: 'Resolved',
    priority: 'High',
    ownerId: '2',
    createdAt: '2024-03-10T14:00:00Z',
    updatedAt: '2024-03-12T11:00:00Z',
    createdBy: '2',
    updatedBy: 'admin',
    isDeleted: false,
  },
  {
    id: 't4',
    title: 'Report download not working',
    description: 'The monthly rent collection report fails to download. Browser shows a 504 error.',
    status: 'Open',
    priority: 'Low',
    ownerId: '4',
    createdAt: '2024-03-16T07:30:00Z',
    updatedAt: '2024-03-16T07:30:00Z',
    createdBy: '4',
    updatedBy: '4',
    isDeleted: false,
  },
];

// Matches: SuperAdminAuditLog
