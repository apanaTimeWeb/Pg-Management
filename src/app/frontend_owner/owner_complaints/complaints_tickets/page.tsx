import { OwnerComplaintsTicketsMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsMain';
import { resolveOwnerComplaintsTicketsView, type OwnerComplaintsTicketsRouteQuery } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';

export default async function Page({ searchParams }: { searchParams: Promise<OwnerComplaintsTicketsRouteQuery> }) {
  const { view } = await searchParams;
  const selected = resolveOwnerComplaintsTicketsView(view);
  return <OwnerComplaintsTicketsMain selected={selected} />;
}
