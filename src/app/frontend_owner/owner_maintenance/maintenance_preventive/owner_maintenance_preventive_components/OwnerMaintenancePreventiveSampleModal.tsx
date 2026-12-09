'use client';

import { Wrench } from 'lucide-react';

interface OwnerMaintenancePreventiveSampleModalProps {
  onClose: () => void;
  onSubmit: () => void;
}

export function OwnerMaintenancePreventiveSampleModal({ onClose, onSubmit }: OwnerMaintenancePreventiveSampleModalProps) {
  return (
  <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="bg-card rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
      <div className="p-5 border-b border-border/50 flex items-center justify-between bg-[#1A3A5C] text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Wrench className="w-5 h-5 text-red-400" /> New Task
        </h2>
        <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">X</button>
      </div>
      <div className="p-6 space-y-4 bg-page/50">
         <div>
          <label className="block text-xs font-bold text-secondary uppercase mb-2">Task Title</label>
          <input type="text" placeholder="e.g. Monthly Lift Service" className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:border-[#F5A623] text-sm font-bold text-primary" />
        </div>
      </div>
      <div className="p-5 border-t border-border/50 bg-card flex justify-end gap-3">
        <button onClick={onClose} className="px-5 py-2 bg-[var(--bg-overlay)] text-secondary rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
        <button onClick={onSubmit} className="px-5 py-2 bg-[#1A3A5C] text-white rounded-xl font-bold">Submit</button>
      </div>
    </div>
  </div>
  );
}
