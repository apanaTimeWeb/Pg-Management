'use client';
import { Suspense } from 'react';
import { SuperadminFeatureFlagsControlsMain } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/components/SuperadminFeatureFlagsControlsMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminFeatureFlagsControlsHostInput } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/contracts/host-stubs';
export function SuperadminFeatureFlagsControlsPreviewHarness(input: SuperadminFeatureFlagsControlsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminFeatureFlagsControlsMain {...input}/></Suspense>;
}
