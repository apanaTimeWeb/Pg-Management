'use client';
import { Suspense } from 'react';
import { SuperadminFeatureFlagsControlsMain } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminFeatureFlagsControlsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminFeatureFlagsControlsMain/></Suspense>;
}
