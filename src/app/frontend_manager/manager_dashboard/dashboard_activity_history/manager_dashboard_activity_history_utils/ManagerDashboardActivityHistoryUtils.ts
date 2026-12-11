import type { ManagerDashboardActivityHistoryLog } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_types/ManagerDashboardActivityHistoryTypes';

export const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return {
      date: d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

export function filterActivityHistory(auditLogs: ManagerDashboardActivityHistoryLog[], searchTerm: string, filterModule: string) {
  return auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModule = filterModule === 'All' || log.module === filterModule;
    return matchesSearch && matchesModule;
  });
}
