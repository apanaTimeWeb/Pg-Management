import { ChevronRight } from 'lucide-react';
import type { ReportCategory, ReportMetric } from '@/app/frontend_manager/manager_dashboard/dashboard_reports/manager_dashboard_reports_types/ManagerDashboardReportsTypes';

export function ManagerDashboardReportsMetrics({ activeCategory }: { activeCategory: ReportCategory }) {
  // Dummy metrics based on category
  const getMetrics = (): ReportMetric[] => {
    switch (activeCategory) {
      case 'Students':
        return [
          { label: 'Active Students', value: '145', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'New Admissions', value: '12', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Check-outs', value: '5', color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'On Notice Period', value: '8', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Room-wise Allocation', value: 'View', color: 'text-blue-600', bg: 'bg-blue-50', isLink: true },
        ];
      case 'Occupancy':
        return [
          { label: 'Room Occupancy', value: '85%', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Bed Occupancy', value: '145/160', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Vacant Beds', value: '12', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Maintenance Beds', value: '3', color: 'text-red-600', bg: 'bg-red-50' },
        ];
      case 'Attendance':
        return [
          { label: 'Daily Attendance', value: '92%', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Monthly Avg.', value: '89%', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Student-wise', value: 'View', color: 'text-indigo-600', bg: 'bg-indigo-50', isLink: true },
          { label: 'Room-wise', value: 'View', color: 'text-indigo-600', bg: 'bg-indigo-50', isLink: true },
        ];
      case 'Fees':
        return [
          { label: "Today's Collection", value: '₹45,000', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Pending Dues', value: '₹1.2L', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Overdue (Critical)', value: '₹35,000', color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Payment History', value: 'View', color: 'text-indigo-600', bg: 'bg-indigo-50', isLink: true },
        ];
      case 'Leave':
        return [
          { label: 'Pending Requests', value: '4', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Approved (This Month)', value: '28', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Current Outings', value: '15', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Overdue Returns', value: '2', color: 'text-red-600', bg: 'bg-red-50' },
        ];
      case 'Complaints':
        return [
          { label: 'New / Unassigned', value: '5', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Pending Resolution', value: '3', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Resolved (This Month)', value: '42', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Category-wise Breakdown', value: 'View', color: 'text-indigo-600', bg: 'bg-indigo-50', isLink: true },
        ];
      case 'Mess':
        return [
          { label: "Today's Meal Count", value: '135', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Avg. Meal Attendance', value: '88%', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Menu Report', value: 'View', color: 'text-indigo-600', bg: 'bg-indigo-50', isLink: true },
        ];
      case 'Inventory':
        return [
          { label: 'Total Categories', value: '12', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Low Stock Alerts', value: '3', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Monthly Usage', value: 'View', color: 'text-blue-600', bg: 'bg-blue-50', isLink: true },
          { label: 'Damage/Loss', value: '₹2,500', color: 'text-red-600', bg: 'bg-red-50' },
        ];
      default:
        return [];
    }
  };
  return (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {getMetrics().map((metric, idx) => (
              <div key={idx} className="bg-card border border-border/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer">
                <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">{metric.label}</p>
                {metric.isLink ? (
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-black ${metric.bg} ${metric.color}`}>
                    {metric.value} <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <h3 className={`text-2xl font-black ${metric.color}`}>{metric.value}</h3>
                )}
              </div>
            ))}
          </div>
  );
}
