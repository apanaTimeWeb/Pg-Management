import { Users, Bed, ArrowRight, IndianRupee } from 'lucide-react';
import type { ManagerDashboardStats } from '@/app/frontend_manager/manager_dashboard/dashboard_overview/manager_dashboard_overview_types/ManagerDashboardOverviewTypes';

export function ManagerDashboardOverviewPrimaryMetrics({ stats }: { stats: ManagerDashboardStats | null }) {
  return (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            
            {/* Students */}
            <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center"><Users className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/50 px-2 py-0.5 rounded">Students</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-primary">{stats?.totalStudents || 0}</h3>
                <p className="text-xs text-secondary mt-1"><b className="text-green-600 dark:text-green-400">{stats?.activeStudents || 0} Active</b> • {(stats?.totalStudents || 0) - (stats?.activeStudents || 0)} Pending</p>
              </div>
            </div>

            {/* Beds */}
            <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 flex items-center justify-center"><Bed className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/50 px-2 py-0.5 rounded">Beds</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-primary">{stats?.totalBeds || 0}</h3>
                <p className="text-xs text-secondary mt-1"><b className="text-purple-600 dark:text-purple-400">{stats?.occupiedBeds || 0} Occ.</b> • {stats?.vacantBeds || 0} Vacant</p>
              </div>
            </div>

            {/* Movements */}
            <div className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center"><ArrowRight className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/50 px-2 py-0.5 rounded">Movements</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-primary">{(stats?.todayCheckins || 0) + (stats?.todayCheckouts || 0)}</h3>
                <p className="text-xs text-secondary mt-1"><b className="text-green-600 dark:text-green-400">{stats?.todayCheckins || 0} In</b> • <b className="text-orange-600 dark:text-orange-400">{stats?.todayCheckouts || 0} Out</b> Today</p>
              </div>
            </div>

            {/* Finance */}
            <div className="bg-card p-4 rounded-2xl border border-red-200 dark:border-red-900/50 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-50 dark:bg-red-950/30 rounded-bl-full -mr-4 -mt-4"></div>
              <div className="flex justify-between items-start mb-2 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center"><IndianRupee className="w-5 h-5"/></div>
                <span className="text-[10px] font-bold text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-950/50 px-2 py-0.5 rounded">Pending Dues</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-red-700 dark:text-red-400">₹ {(stats?.pendingRentAmount || 0).toLocaleString()}</h3>
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">Expected: ₹{(stats?.totalExpectedRent || 0).toLocaleString()}</p>
              </div>
            </div>

          </div>
  );
}
