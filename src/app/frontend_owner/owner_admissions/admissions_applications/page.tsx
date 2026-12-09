import OwnerAdmissionsApplicationsMain from '@/app/frontend_owner/owner_admissions/admissions_applications/components/OwnerAdmissionsApplicationsMain';
export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const initialView = view === 'Verification' || view === 'Approved' || view === 'Rejected' ? view : 'All';
  return <OwnerAdmissionsApplicationsMain key={initialView} initialView={initialView} />;
}
