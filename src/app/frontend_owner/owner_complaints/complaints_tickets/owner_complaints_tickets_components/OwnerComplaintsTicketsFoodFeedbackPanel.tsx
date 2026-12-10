import { MessageSquare } from 'lucide-react';

/** Original two static food complaints. Distinct from ticket samples, Oversight and stored Log. */
export function OwnerComplaintsTicketsFoodFeedbackPanel() {
  return (
              <div className="border border-border rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500" /> Recent Food Complaints
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-page border border-border/50 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-primary">Suresh Das (401)</span>
                      <span className="text-xs font-bold text-[var(--text-disabled)]">Yesterday</span>
                    </div>
                    <p className="text-sm text-secondary">"The Dal served at lunch had too much salt."</p>
                  </div>
                  <div className="p-4 bg-page border border-border/50 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-primary">Aman Singh (101)</span>
                      <span className="text-xs font-bold text-[var(--text-disabled)]">2 Days Ago</span>
                    </div>
                    <p className="text-sm text-secondary">"Breakfast tea was completely cold."</p>
                  </div>
                </div>
              </div>
  );
}
