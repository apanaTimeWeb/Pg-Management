// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminCommunicationAnnouncementsMain } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsMain';
import { SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/config/superadmin_communication_announcements.url_config';

export function SuperadminCommunicationAnnouncementsRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminCommunicationAnnouncementsMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
