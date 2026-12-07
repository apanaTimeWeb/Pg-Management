import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES, SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/config/superadmin_integrations_providers.url_config';
import SuperadminIntegrationsProvidersLegacyRecords from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/components/SuperadminIntegrationsProvidersLegacyRecords';
import { SuperadminIntegrationsProvidersMain } from '@/app/frontend_superadmin/superadmin_integrations/integrations_providers/components/SuperadminIntegrationsProvidersMain';
export default async function SuperadminIntegrationsProvidersPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES.map(item=>item.tab));
 const selected=SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES.find(item=>item.tab===tab);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_INTEGRATIONS_PROVIDERS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open archived sample records':'Return to domain workspace'}</Link><nav aria-label="integrations source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_INTEGRATIONS_PROVIDERS_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} aria-current={workspace && selected?.tab===item.tab?'page':undefined} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle">{item.label}</Link>)}</nav>{workspace?(<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminIntegrationsProvidersMain tab={tab} key={selected?.tab??'default'}/></Suspense>):<SuperadminIntegrationsProvidersLegacyRecords/>}</section>;
}
