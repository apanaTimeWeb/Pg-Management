import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_BACKUPS_RECOVERY_ROUTES, SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/config/superadmin_backups_recovery.url_config';
import SuperadminBackupsRecoveryLegacyRecords from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryLegacyRecords';
import { SuperadminBackupsRecoveryMain } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryMain';
export default async function SuperadminBackupsRecoveryPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES.map(item=>item.tab));
 const selected=SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES.find(item=>item.tab===tab);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_BACKUPS_RECOVERY_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open archived sample records':'Return to domain workspace'}</Link><nav aria-label="backups source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_BACKUPS_RECOVERY_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} aria-current={workspace && selected?.tab===item.tab?'page':undefined} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle">{item.label}</Link>)}</nav>{workspace?<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminBackupsRecoveryMain tab={tab} key={selected?.tab??'default'}/></Suspense>:<SuperadminBackupsRecoveryLegacyRecords/>}</section>;
}
