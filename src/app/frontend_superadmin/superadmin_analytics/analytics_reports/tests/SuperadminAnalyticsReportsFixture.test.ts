import { describe, expect, it } from 'vitest';
import { MOCK_DASHBOARD_STATS } from '@/app/frontend_superadmin/superadmin_analytics/analytics_reports/mocks/superadmin_analytics_reports_mock_dashboard_stats';
describe('local analytics snapshot',()=>{it('resolves the existing source arrays',()=>{expect(MOCK_DASHBOARD_STATS.latestRequests.map(x=>x.id)).toEqual(['req1','req2','req3','req4']);expect(MOCK_DASHBOARD_STATS.recentAuditLogs.map(x=>x.id)).toEqual(['log1','log2','log3','log4','log5','log6']);});});
