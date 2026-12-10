import { redirect } from 'next/navigation';
import { OWNER_NOTICES_ROUTES } from './owner_notices_url_config';
import { ownerNoticesAnnouncementsRedirect, type OwnerNoticesAnnouncementsRouteQuery } from '@/app/frontend_owner/owner_notices/notices_announcements/owner_notices_announcements_utilities/OwnerNoticesAnnouncementsRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerNoticesAnnouncementsRouteQuery> }) {
  redirect(ownerNoticesAnnouncementsRedirect(OWNER_NOTICES_ROUTES.stored, await searchParams));
}
