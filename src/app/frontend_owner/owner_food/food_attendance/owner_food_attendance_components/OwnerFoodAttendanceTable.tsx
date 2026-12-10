import { OWNER_FOOD_ATTENDANCE_RECORDS, OWNER_FOOD_ATTENDANCE_MEALS } from '../owner_food_attendance_constants/OwnerFoodAttendanceConstants';

/** Renders original four sample records, meal status colors, opt-out labels and no-op Edit Counts. */
export function OwnerFoodAttendanceTable() {
  return (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-page border-y border-border/50 text-[var(--text-disabled)] text-xs uppercase tracking-wider font-bold">
                    <th className="p-4 w-24 text-center">Room</th>
                    <th className="p-4">Student</th>
                    <th className="p-4 text-center">Breakfast</th>
                    <th className="p-4 text-center">Lunch</th>
                    <th className="p-4 text-center">Dinner</th>
                    <th className="p-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {OWNER_FOOD_ATTENDANCE_RECORDS.map((record) => (
                    <tr key={record.id} className={`transition-colors ${record.optOut ? 'bg-red-50/30' : 'hover:bg-page/50'}`}>
                      <td className="p-4 text-center">
                        <span className="w-10 h-10 rounded-full bg-[var(--bg-overlay)] border border-border flex items-center justify-center font-black text-primary mx-auto">
                          {record.room}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-primary text-sm">{record.student}</span>
                          {record.optOut && <span className="text-xs font-bold text-red-500">Opted out for the day</span>}
                        </div>
                      </td>
                      
                      {OWNER_FOOD_ATTENDANCE_MEALS.map((meal) => {
                        const val = record[meal];
                        let color = 'bg-[var(--bg-overlay)] text-[var(--text-disabled)]';
                        if (val === 'Eaten') color = 'bg-green-100 text-green-700 border border-green-200';
                        if (val === 'Missed' || val === 'Opt-Out') color = 'bg-red-100 text-red-700 border border-red-200';
                        
                        return (
                          <td key={meal} className="p-4 text-center">
                            <span className={`px-3 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider ${color}`}>
                              {val}
                            </span>
                          </td>
                        );
                      })}
                      
                      <td className="p-4 text-center">
                        <button className="text-xs font-bold text-blue-600 hover:underline">Edit Counts</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
  );
}
