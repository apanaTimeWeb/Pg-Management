import { Search } from 'lucide-react';

/** Existing uncontrolled search field and status legend; no filtering handler existed. */
export function OwnerFoodAttendanceFilters() {
  return (
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search student or room..." className="w-full pl-9 pr-4 py-2 border border-border rounded-xl text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] bg-page" />
              </div>
              <div className="flex items-center gap-2 font-bold text-sm text-secondary">
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Eaten</span>
                <span className="flex items-center gap-1 ml-3"><div className="w-3 h-3 bg-red-500 rounded-full"></div> Missed / Opt-out</span>
                <span className="flex items-center gap-1 ml-3"><div className="w-3 h-3 bg-gray-300 rounded-full"></div> Pending</span>
              </div>
            </div>
  );
}
