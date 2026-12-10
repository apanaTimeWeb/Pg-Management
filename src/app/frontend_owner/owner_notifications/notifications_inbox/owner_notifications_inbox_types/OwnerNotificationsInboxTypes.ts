import type { LucideIcon } from 'lucide-react';

/** Existing sample display shape, not a delivery or persistence contract. */
export interface OwnerInboxNotification {
  id: number;
  type: string;
  title: string;
  desc: string;
  time: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  unread: boolean;
  channels: string[];
}
export interface OwnerInboxFiltersProps {
  filterUnread: boolean;
  setFilterUnread: (value: boolean) => void;
}
