'use client';
import { Suspense } from 'react';
import { SuperadminBackupsRecoveryMain } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminBackupsRecoveryPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminBackupsRecoveryMain/></Suspense>;
}
