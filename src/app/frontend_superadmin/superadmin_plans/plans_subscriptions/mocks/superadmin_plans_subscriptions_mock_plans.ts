// Existing capability-owned demonstration records, not a backend DTO.
import type { SuperadminPlansSubscriptionsPlan } from '@/app/frontend_superadmin/superadmin_plans/plans_subscriptions/types/superadmin_plans_subscriptions.types';

export const MOCK_PLANS: SuperadminPlansSubscriptionsPlan[] = [
  {
    id: 'p1',
    name: 'Basic',
    price: 999,
    maxProperties: 1,
    maxBeds: 50,
    maxStaff: 2,
    features: ['tenant_management', 'basic_reports', 'email_support'],
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
    createdBy: 'system',
    updatedBy: 'system',
    isDeleted: false,
  },
  {
    id: 'p2',
    name: 'Premium',
    price: 2499,
    maxProperties: 5,
    maxBeds: 500,
    maxStaff: 10,
    features: ['tenant_management', 'advanced_reports', 'payment_gateway', 'staff_logins', 'priority_support'],
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
    createdBy: 'system',
    updatedBy: 'system',
    isDeleted: false,
  },
  {
    id: 'p3',
    name: 'Enterprise',
    price: 4999,
    maxProperties: 999,
    maxBeds: 9999,
    maxStaff: 999,
    features: ['unlimited_properties', 'white_labeling', 'dedicated_support', 'custom_integrations', 'api_access'],
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
    createdBy: 'system',
    updatedBy: 'system',
    isDeleted: false,
  },
];

// Matches: SuperAdminTicket
