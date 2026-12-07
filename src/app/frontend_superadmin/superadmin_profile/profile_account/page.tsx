// @ts-nocheck
import { SuperadminProfileAccountMain } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountMain';

export const metadata = {
  title: 'SuperAdmin Profile | SmartPG',
};

import { Suspense } from 'react';

export default async function SuperadminProfilePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuperadminProfileAccountMain tab={Array.isArray(params.tab) ? params.tab[0] : params.tab} />
    </Suspense>
  );
}
