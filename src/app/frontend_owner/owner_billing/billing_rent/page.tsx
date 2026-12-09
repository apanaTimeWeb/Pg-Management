import OwnerBillingRentMain from '@/app/frontend_owner/owner_billing/billing_rent/components/OwnerBillingRentMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const selectedView = view === 'dues' || view === 'payments' || view === 'receipts' || view === 'fines' || view === 'refunds' ? view : 'rent';
  return <OwnerBillingRentMain key={selectedView} view={selectedView} />;
}
