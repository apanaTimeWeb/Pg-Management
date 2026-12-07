// @ts-nocheck
import { Suspense } from 'react';
import { SuperadminMasterDataCatalogMain } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogMain';

export const metadata = {
  title: 'Master Data | SuperAdmin',
};

export default function SuperadminMasterDataPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuperadminMasterDataCatalogMain />
    </Suspense>
  );
}
