import { AlertTriangle } from 'lucide-react';

/** Original log-status message; no actual record list, logging action or persistence existed. */
export function OwnerFoodWastageLogStatus() {
  return (
            <div className="bg-page border border-border/50 rounded-xl p-6 text-center">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h4 className="font-bold text-primary">Wastage Logging System Active</h4>
              <p className="text-sm text-secondary mt-1">Start logging daily wastage per meal to analyze and reduce food waste.</p>
            </div>
  );
}
