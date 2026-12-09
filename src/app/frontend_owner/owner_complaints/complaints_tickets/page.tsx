import { OwnerComplaintsTicketsSampleMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/components/OwnerComplaintsTicketsSampleMain';

import { OwnerComplaintsTicketsOversightMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/components/OwnerComplaintsTicketsOversightMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  if (view === 'oversight') return <OwnerComplaintsTicketsOversightMain />;
  const selected = view === 'assignments' || view === 'history' ? view : 'complaints';
  return <OwnerComplaintsTicketsSampleMain key={selected} view={selected} />;
}
