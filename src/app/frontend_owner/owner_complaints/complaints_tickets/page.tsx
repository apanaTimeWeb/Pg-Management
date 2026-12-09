import { OwnerComplaintsTicketsSampleMain } from '@/app/frontend_owner/owner_complaints/complaints_tickets/components/OwnerComplaintsTicketsSampleMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const selected = view === 'assignments' || view === 'history' ? view : 'complaints';
  return <OwnerComplaintsTicketsSampleMain key={selected} view={selected} />;
}
