import { OwnerComplaintsTicketsLogMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsLogMain';
import { OwnerComplaintsTicketsSampleMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsSampleMain';
import { OwnerComplaintsTicketsOversightMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_components/OwnerComplaintsTicketsOversightMain';
import type { OwnerComplaintsTicketsRouteView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';

interface OwnerComplaintsTicketsMainProps {
  selected: OwnerComplaintsTicketsRouteView;
}

/** Canonical module entry; each view retains its existing business implementation. */
export function OwnerComplaintsTicketsMain({ selected }: OwnerComplaintsTicketsMainProps) {
  if (selected === 'log') return <OwnerComplaintsTicketsLogMain />;
  if (selected === 'oversight') return <OwnerComplaintsTicketsOversightMain />;
  return <OwnerComplaintsTicketsSampleMain key={selected} view={selected} />;
}
