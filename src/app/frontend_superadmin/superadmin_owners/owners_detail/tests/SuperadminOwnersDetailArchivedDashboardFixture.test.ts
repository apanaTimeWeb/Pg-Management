import { describe, expect, it } from 'vitest';
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_dashboard_stats';
import { MOCK_REQUESTS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_requests';
import { MOCK_AUDIT_LOGS } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/mocks/superadmin_owners_detail_mock_audit_logs';

describe('Superadmin owner-detail archived fixture isolation', () => {
  it('resolves its existing request and audit records through capability-owned fixture imports', () => {
    expect(MOCK_DASHBOARD_STATS.latestRequests).toBe(MOCK_REQUESTS);
    expect(MOCK_DASHBOARD_STATS.recentAuditLogs).toBe(MOCK_AUDIT_LOGS);
    expect(MOCK_REQUESTS.length).toBeGreaterThan(0);
    expect(MOCK_AUDIT_LOGS.length).toBeGreaterThan(0);
  });
});
