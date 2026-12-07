'use client';
import { Suspense } from 'react';
import { SuperadminDataGovernanceRecordsMain } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/components/SuperadminDataGovernanceRecordsMain';

// Existing source preview, not a real API or permission test.
// The preview receives the actual route input and navigation callback, without Next router context.
import type { SuperadminDataGovernanceRecordsHostInput } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_records/contracts/host-stubs';
export function SuperadminDataGovernanceRecordsPreviewHarness(input: Pick<SuperadminDataGovernanceRecordsHostInput, 'tab' | 'onNavigate' | 'onViewChange'>) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminDataGovernanceRecordsMain {...input} navigation={{duplicatesHref: '/frontend_superadmin/superadmin_data_governance/data_governance_duplicates'}}/></Suspense>;
}
