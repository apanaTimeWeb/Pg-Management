import { Suspense } from 'react';
import Link from 'next/link';
import { SUPERADMIN_TICKETS_HELPDESK_ROUTES } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/config/superadmin_tickets_helpdesk.url_config';
import SuperadminTicketsHelpdeskLegacyRecords from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskLegacyRecords';
import { SuperadminSupportHelpdeskMain } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminSupportHelpdeskMain';
export default async function SuperadminTicketsHelpdeskPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
 const params=await searchParams;
 
 const workspace=params.view!=='records' && (params.view==='workspace');
 return <section className="space-y-4 min-w-0"><p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Existing demonstration source; live business APIs and authorization are not verified. No live operation is implied.</p><Link href={SUPERADMIN_TICKETS_HELPDESK_ROUTES.screen+(workspace?'?view=records':'?view=workspace')} className="underline">{workspace?'Open previous records view':'Open existing workflow preview'}</Link>{workspace?<Suspense fallback={<p role="status">Loading demonstration…</p>}><SuperadminSupportHelpdeskMain/></Suspense>:<SuperadminTicketsHelpdeskLegacyRecords/>}</section>;
}
