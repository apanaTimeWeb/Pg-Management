// @ts-nocheck
import { Suspense } from 'react';
import { SuperadminMasterDataCatalogMain } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogMain';

export const metadata = {
  title: 'Master Data | SuperAdmin',
};

export default async function SuperadminMasterDataPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuperadminMasterDataCatalogMain tab={Array.isArray(params.tab) ? params.tab[0] : params.tab} />
    </Suspense>
  );
}
