import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_MARKETING_LEADS_ROUTES, SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/config/superadmin_marketing_leads.url_config';
import SuperadminMarketingLeadsLegacyRecords from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/components/SuperadminMarketingLeadsLegacyRecords';
import { SuperadminMarketingLeadsMain } from '@/app/frontend_superadmin/superadmin_marketing/marketing_leads/components/SuperadminMarketingLeadsMain';
export default async function SuperadminMarketingLeadsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES.map(item=>item.tab));
 const selected=SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES.find(item=>item.tab===tab);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_MARKETING_LEADS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{workspace?'Open archived sample records':'Return to domain workspace'}</Link><nav aria-label="marketing source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_MARKETING_LEADS_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} aria-current={workspace && selected?.tab===item.tab?'page':undefined} className="min-h-[44px] rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{item.label}</Link>)}</nav>{workspace?(<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminMarketingLeadsMain tab={tab} key={selected?.tab??'default'}/></Suspense>):<SuperadminMarketingLeadsLegacyRecords/>}</section>;
}
