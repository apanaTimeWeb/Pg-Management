import { redirect } from 'next/navigation';
import { ownerComplaintsTicketsRedirect, type OwnerComplaintsTicketsRouteQuery } from '@/app/frontend_owner/owner_complaints/complaints_tickets/config/owner_complaints_tickets.url_config';

/** Route-only compatibility entry; preserve original view and unrelated query parameters. */
export default async function Page({ searchParams }: { searchParams: Promise<OwnerComplaintsTicketsRouteQuery> }) {
  redirect(ownerComplaintsTicketsRedirect('assignments', await searchParams));
}
