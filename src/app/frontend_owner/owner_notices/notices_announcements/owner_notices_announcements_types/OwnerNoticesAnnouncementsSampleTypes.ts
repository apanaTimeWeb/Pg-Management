import type { LucideIcon } from 'lucide-react';

export type OwnerNoticesAnnouncementsSampleView = 'list' | 'create' | 'audience' | 'preview';
export interface OwnerNoticesAnnouncementsSampleForm { title: string; type: string; content: string; audience: string }
export interface OwnerNoticesAnnouncementsSampleRecord extends OwnerNoticesAnnouncementsSampleForm {
  id: number;
  date: string;
  readStatus: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}
