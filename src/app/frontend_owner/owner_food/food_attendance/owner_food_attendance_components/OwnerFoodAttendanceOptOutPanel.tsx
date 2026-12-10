import { XCircle, AlertTriangle } from 'lucide-react';

/** Original static opt-out warning and two example entries, mounted in the mixed Feedback tab. */
export function OwnerFoodAttendanceOptOutPanel() {
  return (
              <div className="border border-border rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" /> Today's Meal Opt-Outs
                </h3>
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-red-800">Action Required for Kitchen</h4>
                    <p className="text-xs text-red-600 mt-1">12 students have opted out of meals today. Please inform the kitchen staff to cook less food to minimize wastage.</p>
                  </div>
                </div>
                
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm font-bold text-secondary">Rahul Sharma (101)</span>
                    <span className="text-xs px-2 py-1 bg-red-100 text-red-700 font-bold rounded-lg">Full Day</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm font-bold text-secondary">Amit Verma (103)</span>
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 font-bold rounded-lg">Dinner Only</span>
                  </div>
                </div>
              </div>
  );
}
