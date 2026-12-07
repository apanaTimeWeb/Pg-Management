'use client';
import { Suspense } from 'react';
import { SuperadminBackupsRecoveryMain } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/components/SuperadminBackupsRecoveryMain';

// Existing source preview, not a real API or permission test.
// Route input is explicit; no Next.js navigation shim is needed.
import type { SuperadminBackupsRecoveryHostInput } from '@/app/frontend_superadmin/superadmin_backups/backups_recovery/contracts/host-stubs';
export function SuperadminBackupsRecoveryPreviewHarness(input: SuperadminBackupsRecoveryHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminBackupsRecoveryMain {...input}/></Suspense>;
}
