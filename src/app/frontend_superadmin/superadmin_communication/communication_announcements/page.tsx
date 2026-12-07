import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES, SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/config/superadmin_communication_announcements.url_config';
import SuperadminCommunicationAnnouncementsLegacyRecords from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsLegacyRecords';
import { SuperadminCommunicationAnnouncementsMain } from '@/app/frontend_superadmin/superadmin_communication/communication_announcements/components/SuperadminCommunicationAnnouncementsMain';
export default async function SuperadminCommunicationAnnouncementsPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 const {workspace, tab}=resolveSuperadminSourceView(params, SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES.map(item=>item.tab));
 const selected=SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES.find(item=>item.tab===tab);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open archived sample records':'Return to domain workspace'}</Link><nav aria-label="communication source views" className="flex flex-wrap gap-2 border-b border-border pb-2">{SUPERADMIN_COMMUNICATION_ANNOUNCEMENTS_VIEW_ROUTES.map(item=><Link key={item.tab} href={item.href} aria-current={workspace && selected?.tab===item.tab?'page':undefined} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay aria-[current=page]:bg-primary-subtle">{item.label}</Link>)}</nav>{workspace?<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminCommunicationAnnouncementsMain tab={tab} key={selected?.tab??'default'}/></Suspense>:<SuperadminCommunicationAnnouncementsLegacyRecords/>}</section>;
}
