import { resolveSuperadminSourceView } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';
import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_TICKETS_HELPDESK_ROUTES } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/config/superadmin_tickets_helpdesk.url_config';
import SuperadminTicketsHelpdeskLegacyRecords from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskLegacyRecords';
import { SuperadminTicketsHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskMain';
export default async function SuperadminTicketsHelpdeskPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 
 const { workspace } = resolveSuperadminSourceView(params, []);
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_TICKETS_HELPDESK_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">{workspace?'Open archived sample records':'Return to domain workspace'}</Link>{workspace?<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminTicketsHelpdeskMain/></Suspense>:<SuperadminTicketsHelpdeskLegacyRecords/>}</section>;
}
