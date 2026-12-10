import type { LucideIcon } from 'lucide-react';

/** Original presentation-only channel configuration; not a persisted preference DTO. */
export interface OwnerNotificationChannel {
  name: string;
  icon: LucideIcon;
  color: string;
  desc: string;
  status: boolean;
  locked?: boolean;
}
