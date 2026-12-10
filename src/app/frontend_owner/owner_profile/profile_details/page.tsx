import OwnerProfileDetailsMain from './owner_profile_details_components/OwnerProfileDetailsMain';

import { PROFILE_TABS } from './owner_profile_details_constants/OwnerProfileDetailsConstants';
export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string | string[] }> }) {
  const { tab } = await searchParams;
  const initialTab = typeof tab === 'string' && PROFILE_TABS.some(item => item.id === tab) ? tab : 'personal';
  return <OwnerProfileDetailsMain key={initialTab} initialTab={initialTab} />;
}
