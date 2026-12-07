// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminOwnersDirectoryMain } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/components/SuperadminOwnersDirectoryMain';
import { SUPERADMIN_OWNERS_DIRECTORY_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/config/superadmin_owners_directory.url_config';

export function SuperadminOwnersDirectoryRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminOwnersDirectoryMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_OWNERS_DIRECTORY_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
