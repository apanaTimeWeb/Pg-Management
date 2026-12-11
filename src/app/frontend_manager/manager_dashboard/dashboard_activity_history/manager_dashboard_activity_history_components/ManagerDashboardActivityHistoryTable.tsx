import { Calendar, Clock, CheckCircle2, XCircle, Search } from 'lucide-react';
import type { ManagerDashboardActivityHistoryLog } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_types/ManagerDashboardActivityHistoryTypes';
import { formatDate } from '@/app/frontend_manager/manager_dashboard/dashboard_activity_history/manager_dashboard_activity_history_utils/ManagerDashboardActivityHistoryUtils';

export function ManagerDashboardActivityHistoryTable({ filteredLogs }: { filteredLogs: ManagerDashboardActivityHistoryLog[] }) {
  return (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-page/50 border-b border-border/50">
                <th className="py-4 px-6 text-xs font-black text-secondary uppercase tracking-wider">Date & Time</th>
                <th className="py-4 px-6 text-xs font-black text-secondary uppercase tracking-wider">Action & Details</th>
                <th className="py-4 px-6 text-xs font-black text-secondary uppercase tracking-wider">Module</th>
                <th className="py-4 px-6 text-xs font-black text-secondary uppercase tracking-wider">Target (Student/Room)</th>
                <th className="py-4 px-6 text-xs font-black text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border/30 hover:bg-page/40 transition-colors">
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-primary font-bold">
                        <Calendar className="w-3.5 h-3.5 text-secondary" /> {formatDate(log.dateTime).date}
                      </div>
                      <div className="flex items-center gap-2 text-secondary text-xs mt-1">
                        <Clock className="w-3.5 h-3.5" /> {formatDate(log.dateTime).time}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-primary">{log.action}</div>
                      <div className="text-secondary text-xs mt-1 max-w-xs truncate" title={log.details}>
                        {log.details}
                      </div>
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-bold">
                        {log.moduleIcon}
                        {log.module}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-primary">
                      {log.target}
                    </td>
                    <td className="py-4 px-6 whitespace-nowrap">
                      {log.status === 'Success' ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 border border-green-200 rounded-md text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Success
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-100 text-red-700 border border-red-200 rounded-md text-xs font-bold">
                          <XCircle className="w-3.5 h-3.5" />
                          Failed
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <div className="w-16 h-16 bg-page rounded-full flex items-center justify-center mx-auto mb-4 border border-border shadow-sm">
                      <Search className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-lg font-bold text-primary">No Logs Found</h3>
                    <p className="text-secondary text-sm mt-1">Adjust your search or filters to see more results.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
  );
}
