// RESPONSIBILITY: Route navigation injection; standalone workspace stays router-independent.
'use client';
import { useRouter } from 'next/navigation';
import { SuperadminAuditLogsMain } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsMain';
import { SUPERADMIN_AUDIT_LOGS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/config/superadmin_audit_logs.url_config';

export function SuperadminAuditLogsRouteHost({ tab }: { tab?: string }) {
  const router = useRouter();
  return <SuperadminAuditLogsMain tab={tab} onViewChange={next => {
    const route = SUPERADMIN_AUDIT_LOGS_VIEW_ROUTES.find(item => item.tab === next);
    if (route) router.push(route.href);
  }}/>;
}
