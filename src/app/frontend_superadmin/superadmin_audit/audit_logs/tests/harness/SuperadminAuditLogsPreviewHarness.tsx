'use client';
import { Suspense } from 'react';
import { SuperadminAuditLogsMain } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/components/SuperadminAuditLogsMain';

// Existing source preview, not a real API or permission test.
// Explicit route input; no Next navigation shim is needed by this harness.
import type { SuperadminAuditLogsHostInput } from '@/app/frontend_superadmin/superadmin_audit/audit_logs/contracts/host-stubs';
export function SuperadminAuditLogsPreviewHarness(input: SuperadminAuditLogsHostInput = {}) {
  return <Suspense fallback={<p role="status">Loading preview…</p>}><SuperadminAuditLogsMain {...input}/></Suspense>;
}
