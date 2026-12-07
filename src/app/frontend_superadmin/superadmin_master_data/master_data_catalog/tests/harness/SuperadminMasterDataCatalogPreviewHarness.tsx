'use client';
import { Suspense } from 'react';
import { SuperadminMasterDataCatalogMain } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminMasterDataCatalogPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminMasterDataCatalogMain/></Suspense>;
}
