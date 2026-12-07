// @ts-nocheck
import { SuperadminProfileAccountMain } from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileAccountMain';

export const metadata = {
  title: 'SuperAdmin Profile | SmartPG',
};

import { Suspense } from 'react';

export default function SuperadminProfilePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuperadminProfileAccountMain />
    </Suspense>
  );
}
