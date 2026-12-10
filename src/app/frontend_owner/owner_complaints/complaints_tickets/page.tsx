import { OwnerComplaintsTicketsLogMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsLogMain';
import { OwnerComplaintsTicketsSampleMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsSampleMain';
import { OwnerComplaintsTicketsOversightMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightMain';
import { resolveOwnerComplaintsTicketsView, type OwnerComplaintsTicketsRouteQuery } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerComplaintsTicketsRouteQuery> }) {
  const { view } = await searchParams;
  const selected = resolveOwnerComplaintsTicketsView(view);
  if (selected === 'log') return <OwnerComplaintsTicketsLogMain />;
  if (selected === 'oversight') return <OwnerComplaintsTicketsOversightMain />;
  return <OwnerComplaintsTicketsSampleMain key={selected} view={selected} />;
}
