import { CheckCircle2, XCircle } from 'lucide-react';

/** Two original static overview cards. Fragment keeps both as direct children of the host grid. */
export function OwnerFoodAttendanceKpis() {
  return (
    <>
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl"><CheckCircle2 className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Avg Attendance</p>
            <h3 className="text-2xl font-black text-green-600">82%</h3>
          </div>
        </div>
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl"><XCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Meal Opt-Outs</p>
            <h3 className="text-2xl font-black text-red-600">12</h3>
          </div>
        </div>
    </>
  );
}
