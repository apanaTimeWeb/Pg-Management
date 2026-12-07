// Source-derived owner detail presentation types, owned by this capability.
import type { BaseEntity } from '@/lib/types/contract';
export interface User extends BaseEntity {
  role: 'owner' | 'manager' | 'staff' | 'student';
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Pending' | 'Suspended' | 'Inactive';
  mustChangePassword?: boolean;
  ownerId?: string; // Optional, if user is an owner, this links to their owner profile
}

export interface OwnerProfile extends BaseEntity {
  userId: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  gst?: string;
  pan?: string;
  expectedPgs?: number;
  expectedBeds?: number;
}

export interface Owner360Data {
  owner: OwnerProfile;
  user?: User;
  subscription?: unknown; // To be strictly typed when subscription module is refactored
  properties: unknown[];
  managersCount: number;
  studentsCount: number;
  recentPayments: unknown[];
  tickets: unknown[];
}
