import { MessageSquare } from 'lucide-react';

/** Original static Food Complaints count; not a calculation from stored complaints. */
export function OwnerComplaintsTicketsFoodFeedbackKpi() {
  return (
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><MessageSquare className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Food Complaints</p>
            <h3 className="text-2xl font-black text-primary">2</h3>
          </div>
        </div>
  );
}
