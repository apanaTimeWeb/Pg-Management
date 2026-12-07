// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminBackupsRecoveryMain } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryMain';
import { SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/config/superadmin_backups_recovery.url_config';

export function SuperadminBackupsRecoveryRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminBackupsRecoveryMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
