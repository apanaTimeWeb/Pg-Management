import OwnerCheckinCheckoutRecordsMain from '@/app/frontend_owner/owner_checkin_checkout/checkin_checkout_records/components/OwnerCheckinCheckoutRecordsMain';
import OwnerCheckinCheckoutRecordsLegacyView from '@/app/frontend_owner/owner_checkin_checkout/checkin_checkout_records/components/OwnerCheckinCheckoutRecordsLegacyView';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  if (view === 'checkin' || view === 'checkout' || view === 'history' || view === 'transfers') return <OwnerCheckinCheckoutRecordsLegacyView key={view} view={view} />;
  return <OwnerCheckinCheckoutRecordsMain />;
}
