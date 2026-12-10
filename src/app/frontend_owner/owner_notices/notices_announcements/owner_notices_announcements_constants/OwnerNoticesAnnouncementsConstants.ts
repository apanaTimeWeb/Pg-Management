import { AlertCircle, Bell, Info, Phone, Smartphone, Mail, type LucideIcon } from 'lucide-react';
import type { OwnerNoticesAnnouncementsForm } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsTypes';

export const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string; icon: LucideIcon }> = {
  high:   { label: 'Urgent',    color: 'text-danger',   bg: 'bg-danger-bg',   icon: AlertCircle },
  medium: { label: 'Important', color: 'text-warning',  bg: 'bg-warning-bg',  icon: Bell },
  low:    { label: 'Normal',    color: 'text-success',  bg: 'bg-success-bg',  icon: Info },
};

export const EMPTY_FORM: OwnerNoticesAnnouncementsForm = { title: '', category: 'general', priority: 'medium', content: '', targetPG: 'all' };

export const CHANNEL_ICONS: Record<string, LucideIcon> = { whatsapp: Phone, sms: Smartphone, email: Mail, push: Bell };
