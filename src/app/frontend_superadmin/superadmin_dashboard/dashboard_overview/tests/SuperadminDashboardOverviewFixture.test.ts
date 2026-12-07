import { describe, expect, it } from 'vitest';
import { platformApi } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/api/superadmin_dashboard_overview.api';

describe('dashboard legacy fixture boundary', () => {
  it('resolves the original request and audit fixtures without importing sibling capabilities', () => {
    const snapshot = platformApi.getDashboardStats();
    expect(snapshot.latestRequests.map(record => record.id)).toEqual(['req1','req2','req3','req4']);
    expect(snapshot.recentAuditLogs.map(record => record.id)).toEqual(['log1','log2','log3','log4','log5','log6']);
    expect(snapshot.mrr).toBe(1250000);
  });
});
