'use client';
import { Suspense } from 'react';
import { SuperadminFeatureFlagsMain } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminFeatureFlagsControlsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminFeatureFlagsMain/></Suspense>;
}
