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

// Presentation records describe only fields already rendered by the preview.
// They are not server DTOs or persistence contracts.
export interface Owner360PropertyPreview { id:string; name:string; city:string; managers:number; occupied:number; capacity:number; }
export interface Owner360PaymentPreview { id:string; date:string; mode:string; amount:number; }
export interface Owner360TicketPreview { id:string; issue:string; status:string; }
export interface Owner360SubscriptionPreview { planId?:string; maxProperties?:number; maxBeds?:number; maxStaff?:number; }
export interface Owner360Data {
  owner: OwnerProfile;
  user?: User;
  subscription?: Owner360SubscriptionPreview; // Server contract remains missing.
  properties: Owner360PropertyPreview[];
  managersCount: number;
  studentsCount: number;
  recentPayments: Owner360PaymentPreview[];
  tickets: Owner360TicketPreview[];
}
