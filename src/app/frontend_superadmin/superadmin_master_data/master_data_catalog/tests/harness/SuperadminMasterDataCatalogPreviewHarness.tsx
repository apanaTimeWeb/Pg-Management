'use client';
import { Suspense } from 'react';
import { SuperadminMasterDataCatalogMain } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/components/SuperadminMasterDataCatalogMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no navigation shim needed.
import type { SuperadminMasterDataCatalogHostInput } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/contracts/host-stubs';
export function SuperadminMasterDataCatalogPreviewHarness(input: SuperadminMasterDataCatalogHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminMasterDataCatalogMain {...input}/></Suspense>;
}
