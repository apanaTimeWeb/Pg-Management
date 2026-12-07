'use client';
import { Suspense } from 'react';
import { SuperadminSettingsConfigurationMain } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminSettingsConfigurationHostInput } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/contracts/host-stubs';
export function SuperadminSettingsConfigurationPreviewHarness(input: SuperadminSettingsConfigurationHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminSettingsConfigurationMain {...input}/></Suspense>;
}
