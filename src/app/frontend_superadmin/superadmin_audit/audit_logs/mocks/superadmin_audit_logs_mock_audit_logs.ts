// @ts-nocheck
// Central repository for all hardcoded mock data used across the Superadmin module.
// All fields are aligned to match their respective TypeScript interfaces exactly.

// Matches: OwnerDirectoryItem (which extends OwnerProfile + BaseEntity)
export const MOCK_AUDIT_LOGS = [
  {
    id: 'log1',
    action: 'OWNER_REQUEST_APPROVED',
    actorId: 'superadmin',
    targetId: 'req3',
    details: 'Approved owner request for Neha Gupta (Gupta Residency)',
    createdAt: '2024-03-13T11:05:00Z',
  },
  {
    id: 'log2',
    action: 'PLAN_UPDATED',
    actorId: 'superadmin',
    entityId: 'p2',
    entity: 'plan',
    details: 'Updated Premium plan price from Rs.1999 to Rs.2499',
    createdAt: '2024-03-12T14:30:00Z',
  },
  {
    id: 'log3',
    action: 'OWNER_STATUS_CHANGED',
    actorId: 'superadmin',
    targetId: '3',
    details: 'Changed status of Amit Kumar to Inactive',
    createdAt: '2024-03-11T10:20:00Z',
  },
  {
    id: 'log4',
    action: 'OWNER_REQUEST_HOLD',
    actorId: 'superadmin',
    targetId: 'req4',
    details: 'Put request from Suresh Babu on hold — GST documents pending',
    createdAt: '2024-03-11T10:00:00Z',
  },
  {
    id: 'log5',
    action: 'SETTINGS_UPDATED',
    actorId: 'superadmin',
    details: 'Updated platform support email to support@spgplatform.com',
    createdAt: '2024-03-10T09:00:00Z',
  },
  {
    id: 'log6',
    action: 'ADMIN_LOGIN',
    actorId: 'superadmin',
    details: 'Superadmin logged in from IP 192.168.1.10',
    createdAt: '2024-03-10T08:55:00Z',
  },
];

// Dashboard Stats - NOTE: field names MUST match SuperAdminDashboardData interface exactly
// SuperAdminDashboardData expects: mrr (not monthlyRecurringRevenue)
