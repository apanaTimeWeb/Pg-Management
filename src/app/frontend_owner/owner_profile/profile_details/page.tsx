import OwnerProfileDetailsMain from '@/app/frontend_owner/owner_profile/profile_details/components/OwnerProfileDetailsMain';

const tabs = ['personal', 'pg_info', 'contact', 'security', 'sessions', 'notifications'];
export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string | string[] }> }) {
  const { tab } = await searchParams;
  const initialTab = typeof tab === 'string' && tabs.includes(tab) ? tab : 'personal';
  return <OwnerProfileDetailsMain key={initialTab} initialTab={initialTab} />;
}
