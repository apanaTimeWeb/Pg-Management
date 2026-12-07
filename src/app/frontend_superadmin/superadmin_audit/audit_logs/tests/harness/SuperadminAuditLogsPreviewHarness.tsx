'use client';
import { Suspense } from 'react';
import { SuperadminAuditLogsMain } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsMain';

// Existing source preview, not a real API or permission test.
// Framework navigation is supplied by the colocated RTL test where required.
export function SuperadminAuditLogsPreviewHarness() {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAuditLogsMain/></Suspense>;
}
