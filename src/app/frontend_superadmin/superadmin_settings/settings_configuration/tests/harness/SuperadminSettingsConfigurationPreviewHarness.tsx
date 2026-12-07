'use client';
import { Suspense } from 'react';
import { SuperadminGlobalConfigMain } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminGlobalConfigMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminSettingsConfigurationPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminGlobalConfigMain/></Suspense>;
}
