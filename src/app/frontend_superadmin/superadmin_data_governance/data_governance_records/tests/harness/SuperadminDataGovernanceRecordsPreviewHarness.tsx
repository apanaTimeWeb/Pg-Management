'use client';
import { Suspense } from 'react';
import { SuperadminDataGovernanceRecordsMain } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminDataGovernanceRecordsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDataGovernanceRecordsMain navigation={{duplicatesHref: '/frontend_superadmin/superadmin_data_governance/data_governance_duplicates'}}/></Suspense>;
}
