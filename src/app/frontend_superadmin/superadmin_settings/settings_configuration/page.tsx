import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES, SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/config/superadmin_settings_configuration.url_config';
import SuperadminSettingsConfigurationLegacyRecords from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationLegacyRecords';
import { SuperadminSettingsConfigurationRouteHost } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationRouteHost';
export default async function SuperadminSettingsConfigurationPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES.map(item=>item.tab));
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_SETTINGS_CONFIGURATION_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open archived sample records':'Return to domain workspace'}</Link>{!workspace && <nav aria-label="settings source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_SETTINGS_CONFIGURATION_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle">{item.label}</Link>)}</nav>}{workspace?(<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminSettingsConfigurationRouteHost tab={tab}/></Suspense>):<SuperadminSettingsConfigurationLegacyRecords/>}</section>;
}
