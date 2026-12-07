import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_ANALYTICS_REPORTS_ROUTES, SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/config/superadmin_analytics_reports.url_config';
import SuperadminAnalyticsReportsLegacyRecords from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsLegacyRecords';
import { SuperadminAnalyticsReportsMain } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/components/SuperadminAnalyticsReportsMain';
export default async function SuperadminAnalyticsReportsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES.map(item=>item.tab));
 const selected=SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES.find(item=>item.tab===tab);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_ANALYTICS_REPORTS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open archived sample records':'Return to domain workspace'}</Link><nav aria-label="analytics source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_ANALYTICS_REPORTS_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} aria-current={workspace && selected?.tab===item.tab?'page':undefined} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle">{item.label}</Link>)}</nav>{workspace?<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminAnalyticsReportsMain tab={tab} key={selected?.tab??'default'}/></Suspense>:<SuperadminAnalyticsReportsLegacyRecords/>}</section>;
}
